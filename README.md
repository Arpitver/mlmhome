# VoltCraft — Home Appliance Manufacturing & MLM ERP (Full-Stack)

Full-stack Node.js + Express + SQLite + Razorpay application for Home Appliance Manufacturing, Bill of Materials (BOM), E-Commerce, Binary/Generation MLM Commissions, E-Wallet Payouts, GST Invoicing, and Warranty Serial Tracking.

## Project Structure
- `server.js` — Express server & REST API entry point
- `database/schema.sql` — SQLite / SQL relational schema & seed tables
- `services/mlmEngine.js` — Binary placement, BV propagation, Direct/Level/Binary commission engine
- `routes/auth.js` — JWT authentication & distributor onboarding
- `routes/manufacturing.js` — Raw materials, BOM, production batches & QC stock release
- `routes/store.js` — Appliance catalog & GST order creation
- `routes/payment.js` — Razorpay order creation, HMAC-SHA256 signature verification & webhook
- `routes/mlm.js` — Binary tree API, commission ledger, binary closing & E-Wallet withdrawals
- `routes/warranty.js` — Appliance serial tracking & service tickets
- `public/` — Separated HTML (`index.html`), CSS (`css/styles.css`), JS (`js/app.js`), and product assets (`assets/`)

## Quick Start
```bash
npm install
cp .env.example .env
# Add your Razorpay test keys in .env
npm start
```
Open `http://localhost:4000` in your browser.
