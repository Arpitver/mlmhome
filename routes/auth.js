const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database/db');
const { findSpilloverSlot } = require('../services/mlmEngine');

const router = express.Router();

router.post('/register', (req, res) => {
  const { name, phone, email, password, city, sponsorId, leg } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }
  const existing = db.prepare('SELECT id FROM members WHERE email = ?').get(email);
  if (existing) return res.status(409).json({ error: 'Email already registered.' });

  const count = db.prepare('SELECT COUNT(*) AS c FROM members').get().c;
  const newId = 'VC-' + (1001 + count);
  const hash = bcrypt.hashSync(password, 10);
  const placedLeg = leg === 'R' ? 'R' : 'L';
  const parentId = sponsorId ? findSpilloverSlot(sponsorId, placedLeg) : null;

  const tx = db.transaction(() => {
    db.prepare(`
      INSERT INTO members (id, name, phone, email, password_hash, city, sponsor_id, parent_id, leg, joined_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(newId, name, phone || '', email, hash, city || 'Noida, UP', sponsorId || null, parentId, parentId ? placedLeg : null, new Date().toISOString().slice(0, 10));

    if (parentId) {
      const col = placedLeg === 'L' ? 'left_child_id' : 'right_child_id';
      db.prepare(`UPDATE members SET ${col} = ? WHERE id = ?`).run(newId, parentId);
    }
  });
  tx();

  const token = jwt.sign({ id: newId, email }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
  res.status(201).json({ id: newId, name, parentId, leg: placedLeg, token });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM members WHERE email = ?').get(email);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }
  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
  res.json({ token, member: { id: user.id, name: user.name, rank: user.rank, walletBalance: user.wallet_balance } });
});

module.exports = router;
