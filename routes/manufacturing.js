const express = require('express');
const db = require('../database/db');

const router = express.Router();

router.get('/raw-materials', (req, res) => {
  const rows = db.prepare('SELECT * FROM raw_materials').all();
  res.json(rows);
});

router.post('/raw-materials/:id/restock', (req, res) => {
  const qty = Number(req.body.qty || 50);
  db.prepare('UPDATE raw_materials SET stock = stock + ? WHERE id = ?').run(qty, req.params.id);
  res.json({ status: 'restocked', id: req.params.id, added: qty });
});

router.get('/batches', (req, res) => {
  const rows = db.prepare('SELECT * FROM production_batches ORDER BY stage_date DESC').all();
  res.json(rows);
});

router.post('/batches', (req, res) => {
  const { productId, qty, supervisor } = req.body;
  const bom = db.prepare('SELECT * FROM product_bom WHERE product_id = ?').all(productId);
  if (!bom.length) return res.status(404).json({ error: 'Product BOM not found.' });

  const tx = db.transaction(() => {
    for (const item of bom) {
      const rm = db.prepare('SELECT * FROM raw_materials WHERE id = ?').get(item.raw_material_id);
      if (!rm || rm.stock < item.qty * qty) {
        throw new Error(`Insufficient stock for ${rm ? rm.name : item.raw_material_id}`);
      }
      db.prepare('UPDATE raw_materials SET stock = stock - ? WHERE id = ?').run(item.qty * qty, item.raw_material_id);
    }
    const batchId = 'BATCH-' + Math.floor(2600 + Math.random() * 900);
    db.prepare(`
      INSERT INTO production_batches (id, product_id, qty, status, stage_date, supervisor)
      VALUES (?, ?, ?, 'In Assembly', ?, ?)
    `).run(batchId, productId, qty, new Date().toISOString().slice(0, 10), supervisor || 'Vikram Patel');
    return batchId;
  });

  try {
    const batchId = tx();
    res.status(201).json({ batchId, status: 'In Assembly' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/batches/:id/advance', (req, res) => {
  const batch = db.prepare('SELECT * FROM production_batches WHERE id = ?').get(req.params.id);
  if (!batch) return res.status(404).json({ error: 'Batch not found.' });

  if (batch.status === 'In Assembly') {
    db.prepare("UPDATE production_batches SET status = 'QC Testing' WHERE id = ?").run(batch.id);
    return res.json({ id: batch.id, status: 'QC Testing' });
  }
  if (batch.status === 'QC Testing') {
    const tx = db.transaction(() => {
      db.prepare("UPDATE production_batches SET status = 'Completed', qc_pass_rate = 100 WHERE id = ?").run(batch.id);
      db.prepare('UPDATE products SET stock = stock + ? WHERE id = ?').run(batch.qty, batch.product_id);
    });
    tx();
    return res.json({ id: batch.id, status: 'Completed', stockAdded: batch.qty });
  }
  res.json({ id: batch.id, status: batch.status });
});

module.exports = router;
