const express = require('express');
const db = require('../database/db');
const { getConfig, runBinaryClosing } = require('../services/mlmEngine');

const router = express.Router();

router.get('/members', (req, res) => {
  const rows = db.prepare('SELECT id, name, phone, email, city, rank, sponsor_id, parent_id, leg, left_child_id, right_child_id, personal_bv, left_bv, right_bv, paid_left_bv, paid_right_bv, wallet_balance, kyc_verified, joined_at FROM members').all();
  res.json(rows);
});

router.get('/config', (req, res) => res.json(getConfig()));

router.put('/config', (req, res) => {
  const { directReferralPct, binaryMatchPct, tdsPct, adminChargePct } = req.body;
  db.prepare('UPDATE plan_config SET direct_referral_pct = ?, binary_match_pct = ?, tds_pct = ?, admin_charge_pct = ? WHERE id = 1')
    .run(directReferralPct, binaryMatchPct, tdsPct, adminChargePct);
  res.json(getConfig());
});

router.post('/closing', (req, res) => {
  const result = runBinaryClosing();
  res.json(result);
});

router.get('/commissions', (req, res) => {
  res.json(db.prepare('SELECT * FROM commissions ORDER BY created_at DESC').all());
});

router.get('/withdrawals', (req, res) => {
  res.json(db.prepare('SELECT * FROM withdrawals ORDER BY created_at DESC').all());
});

router.post('/withdrawals', (req, res) => {
  const { memberId, amount, method } = req.body;
  const member = db.prepare('SELECT wallet_balance FROM members WHERE id = ?').get(memberId);
  if (!member || amount <= 0 || amount > member.wallet_balance) {
    return res.status(400).json({ error: 'Insufficient wallet balance.' });
  }
  const id = 'WD-' + Date.now();
  const tx = db.transaction(() => {
    db.prepare('UPDATE members SET wallet_balance = wallet_balance - ? WHERE id = ?').run(amount, memberId);
    db.prepare("INSERT INTO withdrawals (id, member_id, amount, method, status, created_at) VALUES (?, ?, ?, ?, 'Pending', ?)")
      .run(id, memberId, amount, method, new Date().toISOString().slice(0, 10));
  });
  tx();
  res.status(201).json({ id, status: 'Pending' });
});

router.post('/withdrawals/:id/process', (req, res) => {
  const { status } = req.body; // 'Disbursed' | 'Rejected'
  const wd = db.prepare('SELECT * FROM withdrawals WHERE id = ?').get(req.params.id);
  if (!wd || wd.status !== 'Pending') return res.status(400).json({ error: 'Invalid withdrawal.' });

  const tx = db.transaction(() => {
    db.prepare('UPDATE withdrawals SET status = ? WHERE id = ?').run(status, wd.id);
    if (status === 'Rejected') {
      db.prepare('UPDATE members SET wallet_balance = wallet_balance + ? WHERE id = ?').run(wd.amount, wd.member_id);
    }
  });
  tx();
  res.json({ id: wd.id, status });
});

module.exports = router;
