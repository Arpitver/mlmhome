-- VoltCraft Home Appliance Manufacturing & MLM Schema

CREATE TABLE IF NOT EXISTS plan_config (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  direct_referral_pct REAL NOT NULL DEFAULT 10,
  binary_match_pct REAL NOT NULL DEFAULT 12,
  level_pcts_json TEXT NOT NULL DEFAULT '[5,3,2,1,1]',
  tds_pct REAL NOT NULL DEFAULT 5,
  admin_charge_pct REAL NOT NULL DEFAULT 5,
  bv_per_pair INTEGER NOT NULL DEFAULT 1000
);

INSERT OR IGNORE INTO plan_config (id) VALUES (1);

CREATE TABLE IF NOT EXISTS members (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  city TEXT,
  rank TEXT NOT NULL DEFAULT 'Distributor',
  sponsor_id TEXT REFERENCES members(id),
  parent_id TEXT REFERENCES members(id),
  leg TEXT CHECK (leg IN ('L', 'R') OR leg IS NULL),
  left_child_id TEXT REFERENCES members(id),
  right_child_id TEXT REFERENCES members(id),
  personal_bv INTEGER NOT NULL DEFAULT 0,
  left_bv INTEGER NOT NULL DEFAULT 0,
  right_bv INTEGER NOT NULL DEFAULT 0,
  paid_left_bv INTEGER NOT NULL DEFAULT 0,
  paid_right_bv INTEGER NOT NULL DEFAULT 0,
  wallet_balance REAL NOT NULL DEFAULT 0,
  kyc_verified INTEGER NOT NULL DEFAULT 0,
  joined_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS raw_materials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  unit TEXT NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  reorder_level INTEGER NOT NULL DEFAULT 25,
  unit_cost REAL NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  sku TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  hsn TEXT NOT NULL,
  mrp REAL NOT NULL,
  dp REAL NOT NULL,
  bv INTEGER NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  warranty_months INTEGER NOT NULL DEFAULT 24,
  image_url TEXT
);

CREATE TABLE IF NOT EXISTS product_bom (
  product_id TEXT NOT NULL REFERENCES products(id),
  raw_material_id TEXT NOT NULL REFERENCES raw_materials(id),
  qty INTEGER NOT NULL,
  PRIMARY KEY (product_id, raw_material_id)
);

CREATE TABLE IF NOT EXISTS production_batches (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id),
  qty INTEGER NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('In Assembly', 'QC Testing', 'Completed')),
  stage_date TEXT NOT NULL,
  qc_pass_rate REAL,
  supervisor TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  invoice_no TEXT UNIQUE NOT NULL,
  member_id TEXT NOT NULL REFERENCES members(id),
  subtotal REAL NOT NULL,
  gst REAL NOT NULL,
  total REAL NOT NULL,
  total_bv INTEGER NOT NULL,
  payment_method TEXT,
  razorpay_order_id TEXT,
  gateway_txn_id TEXT,
  status TEXT NOT NULL CHECK (status IN ('Pending', 'Paid', 'Failed')),
  shipping_address TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL REFERENCES orders(id),
  product_id TEXT NOT NULL REFERENCES products(id),
  qty INTEGER NOT NULL,
  dp REAL NOT NULL,
  bv INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS commissions (
  id TEXT PRIMARY KEY,
  member_id TEXT NOT NULL REFERENCES members(id),
  source_member_id TEXT NOT NULL REFERENCES members(id),
  order_id TEXT NOT NULL,
  type TEXT NOT NULL,
  gross REAL NOT NULL,
  tds REAL NOT NULL,
  admin REAL NOT NULL,
  net REAL NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS withdrawals (
  id TEXT PRIMARY KEY,
  member_id TEXT NOT NULL REFERENCES members(id),
  amount REAL NOT NULL,
  method TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Pending', 'Disbursed', 'Rejected')),
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS warranties (
  serial TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id),
  member_id TEXT NOT NULL REFERENCES members(id),
  purchase_date TEXT NOT NULL,
  expiry_date TEXT NOT NULL,
  ticket_status TEXT NOT NULL DEFAULT 'Registered (Active)',
  issue TEXT DEFAULT '—'
);
