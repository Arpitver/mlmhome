const express = require('express');
const crypto = require('crypto');
const Razorpay = require('razorpay');
const db = require('../database/db');
const { propagateBvUpTree, distributeOrderCommissions } = require('../services/mlmEngine');

const router = express.Router();

function getRazorpayClient() {
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_secret_placeholder'
  });
}

// Create Order & Razorpay Payment Intent
router.post('/create-order', async (req, res) => {
  const { memberId, items, shippingAddress } = req.body;
  if (!memberId || !Array.isArray(items) || !items.length) {
    return res.status(400).json({ error: 'memberId and items are required.' });
  }

  let subtotal = 0;
  let totalBv = 0;
  const resolvedItems = [];

  for (const item of items) {
    const prod = db.prepare('SELECT * FROM products WHERE id = ?').get(item.productId);
    if (!prod || prod.stock < item.qty) {
      return res.status(400).json({ error: `Insufficient stock for ${item.productId}` });
    }
    subtotal += prod.dp * item.qty;
    totalBv += prod.bv * item.qty;
    resolvedItems.push({ ...prod, qty: item.qty });
  }

  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;
  const orderId = 'ORD-' + Date.now();
  const invoiceNo = 'VC/26-27/' + Math.floor(1000 + Math.random() * 9000);

  let rzpOrder = { id: 'order_sim_' + Date.now(), amount: total * 100, currency: 'INR' };
  if (process.env.RAZORPAY_KEY_ID && !process.env.RAZORPAY_KEY_ID.includes('placeholder')) {
    const rzp = getRazorpayClient();
    rzpOrder = await rzp.orders.create({
      amount: total * 100,
      currency: 'INR',
      receipt: orderId
    });
  }

  const tx = db.transaction(() => {
    db.prepare(`
      INSERT INTO orders (id, invoice_no, member_id, subtotal, gst, total, total_bv, razorpay_order_id, status, shipping_address, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?, ?)
    `).run(orderId, invoiceNo, memberId, subtotal, gst, total, totalBv, rzpOrder.id, shippingAddress || '', new Date().toISOString());

    const insItem = db.prepare('INSERT INTO order_items (order_id, product_id, qty, dp, bv) VALUES (?, ?, ?, ?, ?)');
    for (const ri of resolvedItems) {
      insItem.run(orderId, ri.id, ri.qty, ri.dp, ri.bv);
    }
  });
  tx();

  res.status(201).json({ orderId, invoiceNo, total, gst, totalBv, razorpayOrder: rzpOrder });
});

// Verify Razorpay Signature & Trigger MLM Engine
router.post('/verify', (req, res) => {
  const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentMethod } = req.body;
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.status === 'Paid') return res.json({ status: 'Already Paid', order });

  if (process.env.RAZORPAY_KEY_SECRET && razorpay_signature) {
    const expected = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');
    if (expected !== razorpay_signature) {
      return res.status(400).json({ error: 'Invalid Razorpay signature.' });
    }
  }

  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);

  const tx = db.transaction(() => {
    db.prepare("UPDATE orders SET status = 'Paid', gateway_txn_id = ?, payment_method = ? WHERE id = ?")
      .run(razorpay_payment_id || ('pay_VC' + Date.now()), paymentMethod || 'Razorpay', orderId);

    for (const it of items) {
      db.prepare('UPDATE products SET stock = stock - ? WHERE id = ?').run(it.qty, it.product_id);
      const prod = db.prepare('SELECT sku, warranty_months FROM products WHERE id = ?').get(it.product_id);
      for (let i = 0; i < it.qty; i++) {
        const serial = `VC-${prod.sku.slice(3, 5)}26-${Math.floor(10000 + Math.random() * 89999)}`;
        const now = new Date();
        const exp = new Date(now);
        exp.setMonth(exp.getMonth() + (prod.warranty_months || 24));
        db.prepare('INSERT INTO warranties (serial, product_id, member_id, purchase_date, expiry_date) VALUES (?, ?, ?, ?, ?)')
          .run(serial, it.product_id, order.member_id, now.toISOString().slice(0, 10), exp.toISOString().slice(0, 10));
      }
    }

    propagateBvUpTree(order.member_id, order.total_bv);
    distributeOrderCommissions(order.member_id, orderId, order.total_bv);
  });
  tx();

  res.json({ status: 'Paid', orderId, bvCredited: order.total_bv });
});

module.exports = router;
