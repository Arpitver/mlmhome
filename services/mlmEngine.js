const db = require('../database/db');

function getConfig() {
  const row = db.prepare('SELECT * FROM plan_config WHERE id = 1').get();
  return {
    directReferralPct: row.direct_referral_pct,
    binaryMatchPct: row.binary_match_pct,
    levelPcts: JSON.parse(row.level_pcts_json),
    tdsPct: row.tds_pct,
    adminChargePct: row.admin_charge_pct,
    bvPerPair: row.bv_per_pair
  };
}

function findSpilloverSlot(startParentId, leg) {
  let cursor = db.prepare('SELECT * FROM members WHERE id = ?').get(startParentId);
  while (cursor) {
    const childCol = leg === 'L' ? cursor.left_child_id : cursor.right_child_id;
    if (!childCol) return cursor.id;
    cursor = db.prepare('SELECT * FROM members WHERE id = ?').get(childCol);
  }
  return startParentId;
}

function propagateBvUpTree(buyerId, bvAmount) {
  db.prepare('UPDATE members SET personal_bv = personal_bv + ? WHERE id = ?').run(bvAmount, buyerId);
  let child = db.prepare('SELECT id, parent_id, leg FROM members WHERE id = ?').get(buyerId);
  while (child && child.parent_id) {
    if (child.leg === 'L') {
      db.prepare('UPDATE members SET left_bv = left_bv + ? WHERE id = ?').run(bvAmount, child.parent_id);
    } else if (child.leg === 'R') {
      db.prepare('UPDATE members SET right_bv = right_bv + ? WHERE id = ?').run(bvAmount, child.parent_id);
    }
    child = db.prepare('SELECT id, parent_id, leg FROM members WHERE id = ?').get(child.parent_id);
  }
}

function updateMemberRanks() {
  const members = db.prepare('SELECT id, personal_bv, left_bv, right_bv FROM members').all();
  const stmt = db.prepare('UPDATE members SET rank = ? WHERE id = ?');
  for (const m of members) {
    const score = m.personal_bv + Math.min(m.left_bv, m.right_bv);
    let rank = 'Distributor';
    if (score >= 40000) rank = 'Diamond';
    else if (score >= 20000) rank = 'Gold Director';
    else if (score >= 8000) rank = 'Silver Star';
    stmt.run(rank, m.id);
  }
}

function distributeOrderCommissions(buyerId, orderId, bvAmount) {
  const buyer = db.prepare('SELECT * FROM members WHERE id = ?').get(buyerId);
  if (!buyer || bvAmount <= 0) return;

  const cfg = getConfig();
  const today = new Date().toISOString().slice(0, 10);
  const insertComm = db.prepare(`
    INSERT INTO commissions (id, member_id, source_member_id, order_id, type, gross, tds, admin, net, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const creditWallet = db.prepare('UPDATE members SET wallet_balance = wallet_balance + ? WHERE id = ?');

  // 1. Direct Referral Bonus
  if (buyer.sponsor_id) {
    const gross = Math.round((bvAmount * cfg.directReferralPct) / 100);
    const tds = Math.round((gross * cfg.tdsPct) / 100);
    const admin = Math.round((gross * cfg.adminChargePct) / 100);
    const net = gross - tds - admin;
    insertComm.run('COM-' + Date.now() + 'D', buyer.sponsor_id, buyer.id, orderId, `Direct Referral (${cfg.directReferralPct}%)`, gross, tds, admin, net, today);
    creditWallet.run(net, buyer.sponsor_id);
  }

  // 2. Generation Level Bonus
  let cursorId = buyer.sponsor_id;
  let level = 1;
  while (cursorId && level <= cfg.levelPcts.length) {
    const cursor = db.prepare('SELECT id, sponsor_id FROM members WHERE id = ?').get(cursorId);
    if (!cursor) break;
    if (level >= 2) {
      const pct = cfg.levelPcts[level - 1] || 0;
      if (pct > 0) {
        const gross = Math.round((bvAmount * pct) / 100);
        const tds = Math.round((gross * cfg.tdsPct) / 100);
        const admin = Math.round((gross * cfg.adminChargePct) / 100);
        const net = gross - tds - admin;
        insertComm.run('COM-' + Date.now() + 'L' + level, cursor.id, buyer.id, orderId, `Level ${level} Gen Bonus (${pct}%)`, gross, tds, admin, net, today);
        creditWallet.run(net, cursor.id);
      }
    }
    cursorId = cursor.sponsor_id;
    level++;
  }

  updateMemberRanks();
}

function runBinaryClosing() {
  const cfg = getConfig();
  const today = new Date().toISOString().slice(0, 10);
  const members = db.prepare('SELECT * FROM members').all();
  let payoutsCreated = 0;
  let totalNetPaid = 0;

  const insertComm = db.prepare(`
    INSERT INTO commissions (id, member_id, source_member_id, order_id, type, gross, tds, admin, net, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const tx = db.transaction(() => {
    for (const m of members) {
      const unpaidL = Math.max(0, m.left_bv - m.paid_left_bv);
      const unpaidR = Math.max(0, m.right_bv - m.paid_right_bv);
      const matchable = Math.min(unpaidL, unpaidR);
      const pairs = Math.floor(matchable / cfg.bvPerPair);
      if (pairs > 0) {
        const matchedBv = pairs * cfg.bvPerPair;
        const gross = Math.round((matchedBv * cfg.binaryMatchPct) / 100);
        const tds = Math.round((gross * cfg.tdsPct) / 100);
        const admin = Math.round((gross * cfg.adminChargePct) / 100);
        const net = gross - tds - admin;

        db.prepare('UPDATE members SET paid_left_bv = paid_left_bv + ?, paid_right_bv = paid_right_bv + ?, wallet_balance = wallet_balance + ? WHERE id = ?')
          .run(matchedBv, matchedBv, net, m.id);

        insertComm.run('COM-BIN-' + m.id + '-' + Date.now(), m.id, m.id, 'BINARY-CLOSE', `Binary Match (${pairs} pairs @ ${cfg.binaryMatchPct}%)`, gross, tds, admin, net, today);
        payoutsCreated++;
        totalNetPaid += net;
      }
    }
  });

  tx();
  return { payoutsCreated, totalNetPaid };
}

module.exports = {
  getConfig,
  findSpilloverSlot,
  propagateBvUpTree,
  distributeOrderCommissions,
  runBinaryClosing
};
