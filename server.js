require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

require('./database/db'); // Initialize SQLite & schema

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/manufacturing', require('./routes/manufacturing'));
app.use('/api/store', require('./routes/store'));
app.use('/api/payment', require('./routes/payment'));
app.use('/api/mlm', require('./routes/mlm'));
app.use('/api/warranty', require('./routes/warranty'));

app.get('/api/health', (req, res) => res.json({ ok: true, service: 'VoltCraft ERP API' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`VoltCraft ERP server running on http://localhost:${PORT}`);
});
