const express = require('express');
const db = require('../database/db');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(db.prepare('SELECT * FROM warranties ORDER BY purchase_date DESC').all());
});

router.post('/:serial/ticket', (req, res) => {
  const { issue, ticketStatus } = req.body;
  db.prepare('UPDATE warranties SET issue = COALESCE(?, issue), ticket_status = COALESCE(?, ticket_status) WHERE serial = ?')
    .run(issue || null, ticketStatus || 'Technician Assigned', req.params.serial);
  res.json({ serial: req.params.serial, status: ticketStatus || 'Technician Assigned' });
});

module.exports = router;
