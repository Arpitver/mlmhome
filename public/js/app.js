// =========================================================================
    // INITIAL SEED DATA & STATE MANAGEMENT
    // =========================================================================
    const STORAGE_KEY = 'voltcraft_mlm_mfg_v1';

    const DEFAULT_DATA = {
      role: 'admin', // 'admin' | 'distributor'
      activeMemberId: 'VC-1001',
      activeTab: 'dashboard',
      planConfig: {
        directReferralPct: 10,
        binaryMatchPct: 12,
        levelPcts: [5, 3, 2, 1, 1], // Levels 1 to 5
        tdsPct: 5,
        adminChargePct: 5,
        bvPerPair: 1000
      },
      rawMaterials: [
        { id: 'RM-01', name: 'Inverter Rotary Compressor', unit: 'pcs', stock: 145, reorderLevel: 40, unitCost: 4800 },
        { id: 'RM-02', name: 'BLDC Direct-Drive Motor', unit: 'pcs', stock: 98, reorderLevel: 30, unitCost: 2600 },
        { id: 'RM-03', name: 'Copper Condenser Coil Set', unit: 'sets', stock: 180, reorderLevel: 50, unitCost: 2100 },
        { id: 'RM-04', name: 'Smart IoT PCB Control Board', unit: 'pcs', stock: 220, reorderLevel: 60, unitCost: 1450 },
        { id: 'RM-05', name: 'Stainless Steel Wash Drum', unit: 'pcs', stock: 82, reorderLevel: 25, unitCost: 1950 },
        { id: 'RM-06', name: 'Insulated Cabinet & Door Shell', unit: 'pcs', stock: 110, reorderLevel: 30, unitCost: 3400 },
        { id: 'RM-07', name: 'Ceramic Induction Glass Top', unit: 'pcs', stock: 260, reorderLevel: 50, unitCost: 850 }
      ],
      products: [
        {
          id: 'AP-101',
          sku: 'VC-AC-15T',
          name: 'VoltCraft 1.5 Ton 5-Star Inverter Split AC',
          category: 'Cooling',
          hsn: '84151010',
          mrp: 48990,
          dp: 36500,
          bv: 5000,
          stock: 34,
          warrantyMonths: 60,
          image: 'assets/ac_opt.jpg',
          bom: [
            { rmId: 'RM-01', qty: 1 },
            { rmId: 'RM-03', qty: 1 },
            { rmId: 'RM-04', qty: 1 }
          ]
        },
        {
          id: 'AP-102',
          sku: 'VC-WM-80AI',
          name: 'VoltCraft 8kg AI Front-Load Washing Machine',
          category: 'Laundry',
          hsn: '84501100',
          mrp: 42990,
          dp: 32000,
          bv: 4200,
          stock: 22,
          warrantyMonths: 48,
          image: 'assets/washer_opt.jpg',
          bom: [
            { rmId: 'RM-02', qty: 1 },
            { rmId: 'RM-04', qty: 1 },
            { rmId: 'RM-05', qty: 1 }
          ]
        },
        {
          id: 'AP-103',
          sku: 'VC-RF-420FF',
          name: 'VoltCraft 420L Frost-Free Side-by-Side Fridge',
          category: 'Cooling',
          hsn: '84181090',
          mrp: 56990,
          dp: 43500,
          bv: 6000,
          stock: 18,
          warrantyMonths: 60,
          image: 'assets/fridge_opt.jpg',
          bom: [
            { rmId: 'RM-01', qty: 1 },
            { rmId: 'RM-04', qty: 1 },
            { rmId: 'RM-06', qty: 1 }
          ]
        },
        {
          id: 'AP-104',
          sku: 'VC-KT-COMBO',
          name: 'VoltCraft Smart Air Fryer & Induction Combo',
          category: 'Kitchen',
          hsn: '85166000',
          mrp: 14990,
          dp: 10500,
          bv: 1500,
          stock: 64,
          warrantyMonths: 24,
          image: 'assets/kitchen_opt.jpg',
          bom: [
            { rmId: 'RM-04', qty: 1 },
            { rmId: 'RM-07', qty: 1 }
          ]
        }
      ],
      productionBatches: [
        { id: 'BATCH-2601', productId: 'AP-101', qty: 20, status: 'Completed', stageDate: '2026-12-09', qcPassRate: 100, supervisor: 'Vikram Patel' },
        { id: 'BATCH-2602', productId: 'AP-102', qty: 15, status: 'QC Testing', stageDate: '2026-12-12', qcPassRate: 98, supervisor: 'Meera Nair' },
        { id: 'BATCH-2603', productId: 'AP-103', qty: 10, status: 'In Assembly', stageDate: '2026-12-13', qcPassRate: null, supervisor: 'Vikram Patel' }
      ],
      members: [
        {
          id: 'VC-1001',
          name: 'Rohan Sharma',
          phone: '+91 98110 45210',
          email: 'rohan.sharma@voltcraft.in',
          city: 'Noida, UP',
          rank: 'Gold Director',
          sponsorId: null,
          parentId: null,
          leg: null,
          leftChildId: 'VC-1002',
          rightChildId: 'VC-1003',
          personalBv: 11000,
          leftBv: 18500,
          rightBv: 15200,
          paidLeftBv: 12000,
          paidRightBv: 12000,
          walletBalance: 24850,
          kycVerified: true,
          joinedAt: '2026-09-14'
        },
        {
          id: 'VC-1002',
          name: 'Ananya Verma',
          phone: '+91 98712 33401',
          email: 'ananya.v@voltcraft.in',
          city: 'Gurugram, HR',
          rank: 'Silver Star',
          sponsorId: 'VC-1001',
          parentId: 'VC-1001',
          leg: 'L',
          leftChildId: 'VC-1004',
          rightChildId: 'VC-1005',
          personalBv: 6500,
          leftBv: 7000,
          rightBv: 5000,
          paidLeftBv: 4000,
          paidRightBv: 4000,
          walletBalance: 9400,
          kycVerified: true,
          joinedAt: '2026-10-02'
        },
        {
          id: 'VC-1003',
          name: 'Karan Malhotra',
          phone: '+91 99104 77822',
          email: 'karan.m@voltcraft.in',
          city: 'Lucknow, UP',
          rank: 'Silver Star',
          sponsorId: 'VC-1001',
          parentId: 'VC-1001',
          leg: 'R',
          leftChildId: 'VC-1006',
          rightChildId: null,
          personalBv: 5000,
          leftBv: 10200,
          rightBv: 0,
          paidLeftBv: 0,
          paidRightBv: 0,
          walletBalance: 6200,
          kycVerified: true,
          joinedAt: '2026-10-09'
        },
        {
          id: 'VC-1004',
          name: 'Priya Singh',
          phone: '+91 98991 22109',
          email: 'priya.singh@voltcraft.in',
          city: 'Ghaziabad, UP',
          rank: 'Distributor',
          sponsorId: 'VC-1002',
          parentId: 'VC-1002',
          leg: 'L',
          leftChildId: null,
          rightChildId: null,
          personalBv: 5000,
          leftBv: 2000,
          rightBv: 0,
          paidLeftBv: 0,
          paidRightBv: 0,
          walletBalance: 1800,
          kycVerified: true,
          joinedAt: '2026-11-05'
        },
        {
          id: 'VC-1005',
          name: 'Deepak Joshi',
          phone: '+91 97118 65432',
          email: 'deepak.j@voltcraft.in',
          city: 'Delhi, DL',
          rank: 'Distributor',
          sponsorId: 'VC-1002',
          parentId: 'VC-1002',
          leg: 'R',
          leftChildId: null,
          rightChildId: null,
          personalBv: 4200,
          leftBv: 0,
          rightBv: 800,
          paidLeftBv: 0,
          paidRightBv: 0,
          walletBalance: 1200,
          kycVerified: false,
          joinedAt: '2026-11-18'
        },
        {
          id: 'VC-1006',
          name: 'Neha Gupta',
          phone: '+91 98390 11223',
          email: 'neha.g@voltcraft.in',
          city: 'Kanpur, UP',
          rank: 'Distributor',
          sponsorId: 'VC-1003',
          parentId: 'VC-1003',
          leg: 'L',
          leftChildId: null,
          rightChildId: null,
          personalBv: 6000,
          leftBv: 4200,
          rightBv: 0,
          paidLeftBv: 0,
          paidRightBv: 0,
          walletBalance: 3100,
          kycVerified: true,
          joinedAt: '2026-12-01'
        }
      ],
      cart: [],
      orders: [
        {
          id: 'ORD-9041',
          invoiceNo: 'VC/26-27/0041',
          memberId: 'VC-1004',
          items: [{ productId: 'AP-101', name: 'VoltCraft 1.5 Ton 5-Star Inverter Split AC', qty: 1, dp: 36500, bv: 5000 }],
          subtotal: 36500,
          gst: 6570,
          total: 43070,
          totalBv: 5000,
          paymentMethod: 'UPI (PhonePe)',
          gatewayTxnId: 'pay_Rzp9941028A',
          status: 'Paid',
          date: '2026-12-10 14:22',
          shippingAddress: 'Plot 44, Indirapuram, Ghaziabad, UP 201014'
        },
        {
          id: 'ORD-9042',
          invoiceNo: 'VC/26-27/0042',
          memberId: 'VC-1006',
          items: [{ productId: 'AP-103', name: 'VoltCraft 420L Frost-Free Side-by-Side Fridge', qty: 1, dp: 43500, bv: 6000 }],
          subtotal: 43500,
          gst: 7830,
          total: 51330,
          totalBv: 6000,
          paymentMethod: 'Razorpay Card •••• 4821',
          gatewayTxnId: 'pay_Rzp9948192C',
          status: 'Paid',
          date: '2026-12-11 18:05',
          shippingAddress: '112 Swaroop Nagar, Kanpur, UP 208002'
        }
      ],
      commissions: [
        { id: 'COM-501', memberId: 'VC-1002', sourceMemberId: 'VC-1004', orderId: 'ORD-9041', type: 'Direct Referral (10%)', gross: 500, tds: 25, admin: 25, net: 450, date: '2026-12-10' },
        { id: 'COM-502', memberId: 'VC-1001', sourceMemberId: 'VC-1004', orderId: 'ORD-9041', type: 'Level 2 Bonus (3%)', gross: 150, tds: 7.5, admin: 7.5, net: 135, date: '2026-12-10' },
        { id: 'COM-503', memberId: 'VC-1003', sourceMemberId: 'VC-1006', orderId: 'ORD-9042', type: 'Direct Referral (10%)', gross: 600, tds: 30, admin: 30, net: 540, date: '2026-12-11' },
        { id: 'COM-504', memberId: 'VC-1001', sourceMemberId: 'VC-1001', orderId: 'CLOSING-12', type: 'Binary Pair Match (12%)', gross: 1440, tds: 72, admin: 72, net: 1296, date: '2026-12-12' }
      ],
      withdrawals: [
        { id: 'WD-301', memberId: 'VC-1002', amount: 4500, method: 'UPI: ananya@okicici', status: 'Pending', date: '2026-12-12' },
        { id: 'WD-302', memberId: 'VC-1001', amount: 10000, method: 'IMPS: HDFC •••• 9912', status: 'Disbursed', date: '2026-12-08' }
      ],
      warranties: [
        { serial: 'VC-AC26-88412', productId: 'AP-101', memberId: 'VC-1004', purchaseDate: '2026-12-10', expiryDate: '2031-12-10', ticketStatus: 'Technician Assigned', issue: 'Standard wall-mount installation' },
        { serial: 'VC-RF26-44109', productId: 'AP-103', memberId: 'VC-1006', purchaseDate: '2026-12-11', expiryDate: '2031-12-11', ticketStatus: 'No Active Ticket', issue: '—' }
      ]
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw);
          if (saved.members && saved.products && saved.orders) return saved;
        }
      } catch (e) {}
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }

    let state = loadState();
    let selectedTreeMemberId = 'VC-1001';
    let storeCategoryFilter = 'All';
    let storeSearchQuery = '';
    let networkSearchQuery = '';
    let chartInstances = {};

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    // =========================================================================
    // UTILITIES
    // =========================================================================
    const fmtINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });
    const getMember = (id) => state.members.find((m) => m.id === id);
    const getProduct = (id) => state.products.find((p) => p.id === id);
    const getRawMat = (id) => state.rawMaterials.find((r) => r.id === id);

    function showToast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      const el = document.createElement('div');
      const colors = {
        success: 'bg-slate-900 text-white border-teal-500',
        error: 'bg-rose-950 text-white border-rose-500',
        info: 'bg-slate-800 text-white border-sky-400'
      };
      el.className = `pointer-events-auto border-l-4 ${colors[type] || colors.success} px-4 py-3 rounded-lg shadow-lg text-xs font-medium flex items-center justify-between gap-3 transition-all`;
      el.innerHTML = `<span>${message}</span>`;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 250);
      }, 3400);
    }

    function openModal(title, bodyHtml, maxWidth = 'max-w-lg') {
      const root = document.getElementById('modal-root');
      const box = document.getElementById('modal-box');
      box.className = `bg-white rounded-xl shadow-2xl border border-slate-200 w-full ${maxWidth} max-h-[90vh] flex flex-col overflow-hidden`;
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-body').innerHTML = bodyHtml;
      root.classList.remove('hidden');
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    function closeModal() {
      document.getElementById('modal-root').classList.add('hidden');
    }

    // =========================================================================
    // MLM COMMISSION & TREE ENGINE
    // =========================================================================
    function propagateBvUpTree(buyerId, bvAmount) {
      let current = getMember(buyerId);
      if (!current) return;
      current.personalBv += bvAmount;

      let child = current;
      while (child && child.parentId) {
        const parent = getMember(child.parentId);
        if (!parent) break;
        if (child.leg === 'L') parent.leftBv += bvAmount;
        if (child.leg === 'R') parent.rightBv += bvAmount;
        child = parent;
      }
    }

    function distributeOrderCommissions(buyerId, orderId, bvAmount) {
      const today = new Date().toISOString().slice(0, 10);
      const buyer = getMember(buyerId);
      if (!buyer || bvAmount <= 0) return;

      const { directReferralPct, levelPcts, tdsPct, adminChargePct } = state.planConfig;

      if (buyer.sponsorId) {
        const sponsor = getMember(buyer.sponsorId);
        if (sponsor) {
          const gross = Math.round((bvAmount * directReferralPct) / 100);
          const tds = Math.round((gross * tdsPct) / 100);
          const admin = Math.round((gross * adminChargePct) / 100);
          const net = gross - tds - admin;
          sponsor.walletBalance += net;
          state.commissions.unshift({
            id: 'COM-' + Math.floor(1000 + Math.random() * 9000),
            memberId: sponsor.id,
            sourceMemberId: buyer.id,
            orderId,
            type: `Direct Referral (${directReferralPct}%)`,
            gross,
            tds,
            admin,
            net,
            date: today
          });
        }
      }

      let cursor = buyer.sponsorId ? getMember(buyer.sponsorId) : null;
      let level = 1;
      while (cursor && level <= levelPcts.length) {
        if (level >= 2 || !buyer.sponsorId) {
          const pct = levelPcts[level - 1] || 0;
          if (pct > 0) {
            const gross = Math.round((bvAmount * pct) / 100);
            const tds = Math.round((gross * tdsPct) / 100);
            const admin = Math.round((gross * adminChargePct) / 100);
            const net = gross - tds - admin;
            cursor.walletBalance += net;
            state.commissions.unshift({
              id: 'COM-' + Math.floor(1000 + Math.random() * 9000),
              memberId: cursor.id,
              sourceMemberId: buyer.id,
              orderId,
              type: `Level ${level} Gen Bonus (${pct}%)`,
              gross,
              tds,
              admin,
              net,
              date: today
            });
          }
        }
        cursor = cursor.sponsorId ? getMember(cursor.sponsorId) : null;
        level++;
      }

      updateMemberRanks();
    }

    function updateMemberRanks() {
      state.members.forEach((m) => {
        const totalBv = m.personalBv + Math.min(m.leftBv, m.rightBv);
        if (totalBv >= 40000) m.rank = 'Diamond';
        else if (totalBv >= 20000) m.rank = 'Gold Director';
        else if (totalBv >= 8000) m.rank = 'Silver Star';
        else m.rank = 'Distributor';
      });
    }

    function runBinaryClosing() {
      const { binaryMatchPct, tdsPct, adminChargePct, bvPerPair } = state.planConfig;
      const today = new Date().toISOString().slice(0, 10);
      let payoutsCreated = 0;
      let totalNetPaid = 0;

      state.members.forEach((m) => {
        const unpaidL = Math.max(0, m.leftBv - m.paidLeftBv);
        const unpaidR = Math.max(0, m.rightBv - m.paidRightBv);
        const matchable = Math.min(unpaidL, unpaidR);
        const pairs = Math.floor(matchable / bvPerPair);
        if (pairs > 0) {
          const matchedBv = pairs * bvPerPair;
          const gross = Math.round((matchedBv * binaryMatchPct) / 100);
          const tds = Math.round((gross * tdsPct) / 100);
          const admin = Math.round((gross * adminChargePct) / 100);
          const net = gross - tds - admin;
          m.paidLeftBv += matchedBv;
          m.paidRightBv += matchedBv;
          m.walletBalance += net;
          state.commissions.unshift({
            id: 'COM-' + Math.floor(1000 + Math.random() * 9000),
            memberId: m.id,
            sourceMemberId: m.id,
            orderId: 'BINARY-CLOSE',
            type: `Binary Match (${pairs} pairs @ ${binaryMatchPct}%)`,
            gross,
            tds,
            admin,
            net,
            date: today
          });
          payoutsCreated++;
          totalNetPaid += net;
        }
      });

      saveState();
      renderAll();
      if (payoutsCreated > 0) {
        showToast(`Binary closing complete: ${payoutsCreated} member(s) credited ${fmtINR(totalNetPaid)} net.`);
      } else {
        showToast('No new matched binary pairs (minimum 1,000 BV on both legs) ready for closing.', 'info');
      }
    }

    // =========================================================================
    // CART & RAZORPAY-STYLE PAYMENT GATEWAY
    // =========================================================================
    function addToCart(productId, qty = 1) {
      const prod = getProduct(productId);
      if (!prod) return;
      if (prod.stock <= 0) {
        showToast('Out of finished stock! Start a manufacturing batch first.', 'error');
        return;
      }
      const existing = state.cart.find((c) => c.productId === productId);
      if (existing) {
        if (existing.qty + qty > prod.stock) {
          showToast(`Only ${prod.stock} units available in factory stock.`, 'error');
          return;
        }
        existing.qty += qty;
      } else {
        state.cart.push({ productId, qty });
      }
      saveState();
      updateCartUI();
      showToast(`Added ${prod.name} to cart.`);
    }

    function updateCartQty(productId, delta) {
      const idx = state.cart.findIndex((c) => c.productId === productId);
      if (idx === -1) return;
      const prod = getProduct(productId);
      const nextQty = state.cart[idx].qty + delta;
      if (nextQty <= 0) {
        state.cart.splice(idx, 1);
      } else if (prod && nextQty <= prod.stock) {
        state.cart[idx].qty = nextQty;
      } else {
        showToast('Reached available factory stock limit.', 'info');
        return;
      }
      saveState();
      updateCartUI();
    }

    function getCartSummary() {
      let subtotal = 0;
      let totalBv = 0;
      let count = 0;
      state.cart.forEach((item) => {
        const p = getProduct(item.productId);
        if (p) {
          subtotal += p.dp * item.qty;
          totalBv += p.bv * item.qty;
          count += item.qty;
        }
      });
      const gst = Math.round(subtotal * 0.18);
      const total = subtotal + gst;
      return { subtotal, gst, total, totalBv, count };
    }

    function updateCartUI() {
      const { subtotal, gst, total, totalBv, count } = getCartSummary();
      const dBadge = document.getElementById('desktop-cart-badge');
      const mBadge = document.getElementById('mobile-cart-badge');
      if (dBadge) dBadge.textContent = count;
      if (mBadge) {
        mBadge.textContent = count;
        mBadge.classList.toggle('hidden', count === 0);
      }

      const container = document.getElementById('cart-items-container');
      const totalsEl = document.getElementById('cart-totals');
      const checkoutBtn = document.getElementById('proceed-checkout-btn');
      const memberSelect = document.getElementById('cart-member-select');

      if (memberSelect) {
        memberSelect.innerHTML = state.members
          .map((m) => `<option value="${m.id}" ${m.id === state.activeMemberId ? 'selected' : ''}>${m.name} (${m.id} • Wallet ${fmtINR(m.walletBalance)})</option>`)
          .join('');
      }

      if (!container) return;
      if (state.cart.length === 0) {
        container.innerHTML = `
          <div class="text-center py-12 text-slate-400">
            <i data-lucide="shopping-bag" class="w-10 h-10 mx-auto mb-2 opacity-40"></i>
            <p class="text-sm font-medium text-slate-600">Your cart is empty</p>
            <p class="text-xs mt-1">Add home appliances from the store to test checkout &amp; BV payout.</p>
          </div>`;
        totalsEl.innerHTML = '';
        checkoutBtn.disabled = true;
      } else {
        container.innerHTML = state.cart
          .map((item) => {
            const p = getProduct(item.productId);
            if (!p) return '';
            return `
            <div class="flex gap-3 p-3 rounded-lg border border-slate-200 bg-white">
              <img src="${p.image}" alt="${p.name}" class="w-14 h-14 rounded-lg object-cover bg-slate-100 shrink-0" />
              <div class="flex-1 min-w-0">
                <div class="text-xs font-semibold text-slate-900 truncate">${p.name}</div>
                <div class="text-[11px] text-slate-500 mt-0.5">${fmtINR(p.dp)} • <span class="text-teal-700 font-medium">${p.bv} BV</span></div>
                <div class="flex items-center gap-2 mt-2">
                  <button type="button" onclick="updateCartQty('${p.id}', -1)" class="w-6 h-6 rounded border border-slate-200 flex items-center justify-center text-xs hover:bg-slate-100">-</button>
                  <span class="text-xs font-semibold tabular-nums">${item.qty}</span>
                  <button type="button" onclick="updateCartQty('${p.id}', 1)" class="w-6 h-6 rounded border border-slate-200 flex items-center justify-center text-xs hover:bg-slate-100">+</button>
                </div>
              </div>
              <div class="text-xs font-semibold text-slate-900 tabular-nums">${fmtINR(p.dp * item.qty)}</div>
            </div>`;
          })
          .join('');

        totalsEl.innerHTML = `
          <div class="flex justify-between text-slate-600"><span>Distributor Subtotal</span><span class="tabular-nums font-medium">${fmtINR(subtotal)}</span></div>
          <div class="flex justify-between text-slate-600"><span>IGST / CGST+SGST (18%)</span><span class="tabular-nums font-medium">${fmtINR(gst)}</span></div>
          <div class="flex justify-between text-teal-700 font-medium"><span>MLM Business Volume</span><span class="tabular-nums">+${totalBv.toLocaleString('en-IN')} BV</span></div>
          <div class="flex justify-between text-sm font-bold text-slate-900 pt-1.5 border-t border-slate-200"><span>Payable Total</span><span class="tabular-nums">${fmtINR(total)}</span></div>
        `;
        checkoutBtn.disabled = false;
      }
      lucide.createIcons();
    }

    function openPaymentGatewayModal({ amount, description, buyerId, onSuccess }) {
      const buyer = getMember(buyerId) || state.members[0];
      const walletSufficient = buyer.walletBalance >= amount;

      openModal('VoltPay Secure Payment Gateway', `
        <div class="space-y-4">
          <div class="bg-slate-900 text-white rounded-xl p-4 flex items-center justify-between">
            <div>
              <div class="text-[11px] uppercase tracking-wider text-teal-400 font-semibold">VoltCraft Merchant Checkout</div>
              <div class="text-sm font-medium mt-0.5">${description}</div>
              <div class="text-xs text-slate-400 mt-0.5">Buyer: ${buyer.name} (${buyer.id})</div>
            </div>
            <div class="text-right">
              <div class="text-[11px] text-slate-400">Amount</div>
              <div class="text-xl font-bold tabular-nums text-white">${fmtINR(amount)}</div>
            </div>
          </div>

          <div>
            <label class="block text-xs font-medium text-slate-700 mb-1">Shipping / Billing Address</label>
            <input id="pg-address" type="text" value="${buyer.city}, India" class="w-full text-xs border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-2">Select Payment Method</label>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2" id="pg-method-tabs">
              <button type="button" data-pm="upi" class="pg-tab px-2.5 py-2 rounded-lg border-2 border-teal-600 bg-teal-50 text-teal-900 text-xs font-semibold">UPI / QR</button>
              <button type="button" data-pm="card" class="pg-tab px-2.5 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-50">Card</button>
              <button type="button" data-pm="netbanking" class="pg-tab px-2.5 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-50">NetBanking</button>
              <button type="button" data-pm="wallet" class="pg-tab px-2.5 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-50">E-Wallet</button>
            </div>
          </div>

          <div id="pg-method-panel" class="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="font-semibold text-slate-800">Instant UPI (GPay / PhonePe / Paytm)</span>
                <span class="text-[11px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full font-medium">Zero Fee</span>
              </div>
              <input id="pg-upi-id" type="text" value="rohan.sharma@okhdfcbank" placeholder="Enter UPI ID (e.g. name@okaxis)" class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs" />
              <p class="text-[11px] text-slate-500">Test mode: Click Pay Now to simulate instant UPI intent approval.</p>
            </div>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-slate-200">
            <label class="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input id="pg-simulate-fail" type="checkbox" class="rounded border-slate-300 text-rose-600" />
              <span>Simulate Gateway Failure</span>
            </label>
            <div class="flex gap-2">
              <button type="button" onclick="closeModal()" class="px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
              <button id="pg-pay-btn" type="button" class="px-5 py-2 text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-lg shadow-sm flex items-center gap-1.5">
                <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
                <span>Pay ${fmtINR(amount)}</span>
              </button>
            </div>
          </div>
        </div>
      `, 'max-w-lg');

      let activeMethod = 'upi';
      const panel = document.getElementById('pg-method-panel');
      document.querySelectorAll('.pg-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeMethod = btn.dataset.pm;
          document.querySelectorAll('.pg-tab').forEach((b) => {
            b.className = 'pg-tab px-2.5 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-50';
          });
          btn.className = 'pg-tab px-2.5 py-2 rounded-lg border-2 border-teal-600 bg-teal-50 text-teal-900 text-xs font-semibold';

          if (activeMethod === 'upi') {
            panel.innerHTML = `
              <div class="space-y-2">
                <div class="font-semibold text-slate-800">Instant UPI (GPay / PhonePe / Paytm)</div>
                <input id="pg-upi-id" type="text" value="rohan.sharma@okhdfcbank" class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs" />
              </div>`;
          } else if (activeMethod === 'card') {
            panel.innerHTML = `
              <div class="space-y-2.5">
                <div class="font-semibold text-slate-800">Credit / Debit Card (Visa / Mastercard / RuPay)</div>
                <input id="pg-card-num" type="text" value="4532 8910 2214 4821" class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs tabular-nums" />
                <div class="grid grid-cols-2 gap-2">
                  <input type="text" value="08/29" placeholder="MM/YY" class="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs" />
                  <input type="password" value="442" placeholder="CVV" class="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs" />
                </div>
              </div>`;
          } else if (activeMethod === 'netbanking') {
            panel.innerHTML = `
              <div class="space-y-2">
                <div class="font-semibold text-slate-800">Corporate &amp; Retail NetBanking</div>
                <select id="pg-bank" class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs">
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>State Bank of India (SBI)</option>
                  <option>Axis Bank</option>
                </select>
              </div>`;
          } else {
            panel.innerHTML = `
              <div class="space-y-2">
                <div class="flex justify-between items-center">
                  <span class="font-semibold text-slate-800">VoltCraft MLM E-Wallet</span>
                  <span class="font-bold tabular-nums ${walletSufficient ? 'text-emerald-700' : 'text-rose-600'}">Bal: ${fmtINR(buyer.walletBalance)}</span>
                </div>
                <p class="text-[11px] ${walletSufficient ? 'text-slate-600' : 'text-rose-600 font-medium'}">
                  ${walletSufficient ? 'Sufficient balance available. Amount will be deducted immediately.' : 'Insufficient wallet balance for this order. Choose UPI/Card/NetBanking.'}
                </p>
              </div>`;
          }
        });
      });

      document.getElementById('pg-pay-btn').addEventListener('click', () => {
        const shouldFail = document.getElementById('pg-simulate-fail').checked;
        if (activeMethod === 'wallet' && !walletSufficient) {
          showToast('Insufficient E-Wallet balance. Switch to UPI or Card.', 'error');
          return;
        }
        const address = document.getElementById('pg-address').value.trim() || buyer.city;
        const payBtn = document.getElementById('pg-pay-btn');
        payBtn.disabled = true;
        payBtn.innerHTML = '<span>Authorizing 3DS / Gateway...</span>';

        setTimeout(() => {
          if (shouldFail) {
            payBtn.disabled = false;
            payBtn.innerHTML = `<span>Retry Payment ${fmtINR(amount)}</span>`;
            showToast('Gateway Error (BANK_DECLINED): Transaction failed. Please retry.', 'error');
            return;
          }
          if (activeMethod === 'wallet') {
            buyer.walletBalance -= amount;
          }
          const methodLabels = {
            upi: `UPI (${document.getElementById('pg-upi-id')?.value || 'Verified'})`,
            card: 'Card •••• 4821',
            netbanking: `NetBanking (${document.getElementById('pg-bank')?.value || 'HDFC'})`,
            wallet: 'MLM E-Wallet'
          };
          const txnId = 'pay_VC' + Math.floor(10000000 + Math.random() * 89999999);
          closeModal();
          onSuccess({ method: methodLabels[activeMethod], txnId, address });
        }, 700);
      });
    }

    function completeCartCheckout() {
      const buyerId = document.getElementById('cart-member-select').value;
      const { subtotal, gst, total, totalBv } = getCartSummary();
      if (state.cart.length === 0) return;

      document.getElementById('cart-drawer').classList.add('hidden');
      openPaymentGatewayModal({
        amount: total,
        description: `Appliance Order (${state.cart.length} SKU, +${totalBv} BV)`,
        buyerId,
        onSuccess: ({ method, txnId, address }) => {
          const orderId = 'ORD-' + Math.floor(9050 + Math.random() * 900);
          const invoiceNo = 'VC/26-27/0' + (state.orders.length + 43);
          const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
          const items = [];

          state.cart.forEach((c) => {
            const p = getProduct(c.productId);
            if (p) {
              p.stock = Math.max(0, p.stock - c.qty);
              items.push({ productId: p.id, name: p.name, qty: c.qty, dp: p.dp, bv: p.bv });
              for (let i = 0; i < c.qty; i++) {
                const serial = `VC-${p.sku.slice(3, 5)}26-${Math.floor(10000 + Math.random() * 89999)}`;
                const expYear = 2026 + Math.round(p.warrantyMonths / 12);
                state.warranties.unshift({
                  serial,
                  productId: p.id,
                  memberId: buyerId,
                  purchaseDate: nowStr.slice(0, 10),
                  expiryDate: `${expYear}${nowStr.slice(4, 10)}`,
                  ticketStatus: 'Registered (Active)',
                  issue: '—'
                });
              }
            }
          });

          const newOrder = {
            id: orderId,
            invoiceNo,
            memberId: buyerId,
            items,
            subtotal,
            gst,
            total,
            totalBv,
            paymentMethod: method,
            gatewayTxnId: txnId,
            status: 'Paid',
            date: nowStr,
            shippingAddress: address
          };
          state.orders.unshift(newOrder);
          state.cart = [];

          propagateBvUpTree(buyerId, totalBv);
          distributeOrderCommissions(buyerId, orderId, totalBv);

          saveState();
          renderAll();
          showToast(`Payment ${txnId} succeeded! Invoice ${invoiceNo} & MLM commissions credited.`);
          openInvoiceModal(orderId);
        }
      });
    }

    function openInvoiceModal(orderId) {
      const ord = state.orders.find((o) => o.id === orderId);
      if (!ord) return;
      const buyer = getMember(ord.memberId);
      openModal(`Tax Invoice — ${ord.invoiceNo}`, `
        <div id="invoice-print-area" class="space-y-4 text-xs">
          <div class="flex justify-between items-start border-b border-slate-200 pb-3">
            <div>
              <div class="text-base font-bold text-slate-900">VoltCraft Appliances Pvt. Ltd.</div>
              <div class="text-slate-500">Plot 18, Sector 63 Manufacturing Zone, Noida, UP 201301</div>
              <div class="text-slate-500">GSTIN: 09AAACV8821K1Z5 • State Code: 09</div>
            </div>
            <div class="text-right">
              <span class="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">PAID</span>
              <div class="mt-1 font-semibold text-slate-900">${ord.invoiceNo}</div>
              <div class="text-slate-500">${ord.date}</div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
            <div>
              <div class="text-[10px] uppercase text-slate-400 font-semibold">Billed To</div>
              <div class="font-semibold text-slate-900">${buyer ? buyer.name : ord.memberId} (${ord.memberId})</div>
              <div class="text-slate-600">${ord.shippingAddress}</div>
            </div>
            <div class="text-right">
              <div class="text-[10px] uppercase text-slate-400 font-semibold">Payment Gateway Ref</div>
              <div class="font-mono font-medium text-slate-900">${ord.gatewayTxnId}</div>
              <div class="text-slate-600">${ord.paymentMethod}</div>
            </div>
          </div>

          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-200 text-slate-500">
                <th class="py-2">Appliance</th>
                <th class="py-2 text-right">Qty</th>
                <th class="py-2 text-right">Rate</th>
                <th class="py-2 text-right">BV</th>
                <th class="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${ord.items.map((it) => `
                <tr>
                  <td class="py-2 font-medium text-slate-800">${it.name}</td>
                  <td class="py-2 text-right tabular-nums">${it.qty}</td>
                  <td class="py-2 text-right tabular-nums">${fmtINR(it.dp)}</td>
                  <td class="py-2 text-right tabular-nums text-teal-700">${it.bv * it.qty}</td>
                  <td class="py-2 text-right tabular-nums font-medium">${fmtINR(it.dp * it.qty)}</td>
                </tr>`).join('')}
            </tbody>
          </table>

          <div class="border-t border-slate-200 pt-3 space-y-1 text-right">
            <div class="text-slate-600">Taxable Value: <span class="font-medium text-slate-900 tabular-nums">${fmtINR(ord.subtotal)}</span></div>
            <div class="text-slate-600">CGST (9%) + SGST (9%): <span class="font-medium text-slate-900 tabular-nums">${fmtINR(ord.gst)}</span></div>
            <div class="text-sm font-bold text-slate-900">Grand Total: <span class="tabular-nums">${fmtINR(ord.total)}</span></div>
          </div>

          <div class="flex justify-end gap-2 pt-3 border-t border-slate-200 no-print">
            <button type="button" onclick="window.print()" class="px-4 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 flex items-center gap-1.5">
              <i data-lucide="printer" class="w-3.5 h-3.5"></i>
              <span>Print GST Invoice</span>
            </button>
          </div>
        </div>
      `, 'max-w-xl');
    }

    // =========================================================================
    // VIEW RENDERERS
    // =========================================================================
    function renderDashboard() {
      const totalRevenue = state.orders.reduce((s, o) => s + o.total, 0);
      const totalStockUnits = state.products.reduce((s, p) => s + p.stock, 0);
      const totalWalletLiability = state.members.reduce((s, m) => s + m.walletBalance, 0);
      const activeMember = getMember(state.activeMemberId) || state.members[0];

      const isAdmin = state.role === 'admin';

      return `
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div class="bg-white p-5 rounded-xl border border-slate-200">
            <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>${isAdmin ? 'Gross Sales (incl. GST)' : 'My Personal BV'}</span>
              <i data-lucide="trending-up" class="w-4 h-4 text-teal-600"></i>
            </div>
            <div class="mt-2 text-2xl font-bold text-slate-900 tabular-nums">${isAdmin ? fmtINR(totalRevenue) : activeMember.personalBv.toLocaleString('en-IN') + ' BV'}</div>
            <div class="mt-1 text-[11px] text-emerald-600 font-medium">${state.orders.length} settled gateway orders</div>
          </div>

          <div class="bg-white p-5 rounded-xl border border-slate-200">
            <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>${isAdmin ? 'Network Distributors' : 'Left / Right Leg BV'}</span>
              <i data-lucide="users" class="w-4 h-4 text-indigo-600"></i>
            </div>
            <div class="mt-2 text-2xl font-bold text-slate-900 tabular-nums">${isAdmin ? state.members.length : `${activeMember.leftBv.toLocaleString('en-IN')} / ${activeMember.rightBv.toLocaleString('en-IN')}`}</div>
            <div class="mt-1 text-[11px] text-slate-500">${isAdmin ? `${state.members.filter((m) => m.kycVerified).length} KYC verified` : `Rank: ${activeMember.rank}`}</div>
          </div>

          <div class="bg-white p-5 rounded-xl border border-slate-200">
            <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Finished Appliance Stock</span>
              <i data-lucide="package-check" class="w-4 h-4 text-amber-600"></i>
            </div>
            <div class="mt-2 text-2xl font-bold text-slate-900 tabular-nums">${totalStockUnits} Units</div>
            <div class="mt-1 text-[11px] text-slate-500">${state.productionBatches.filter((b) => b.status !== 'Completed').length} batches in assembly/QC</div>
          </div>

          <div class="bg-white p-5 rounded-xl border border-slate-200">
            <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>${isAdmin ? 'Total Distributor Wallets' : 'Available E-Wallet'}</span>
              <i data-lucide="wallet" class="w-4 h-4 text-teal-600"></i>
            </div>
            <div class="mt-2 text-2xl font-bold text-slate-900 tabular-nums">${fmtINR(isAdmin ? totalWalletLiability : activeMember.walletBalance)}</div>
            <div class="mt-1 text-[11px] text-slate-500">${state.withdrawals.filter((w) => w.status === 'Pending').length} pending payout request(s)</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div class="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h2 class="text-sm font-semibold text-slate-900">Production Output vs. Appliance Revenue</h2>
                <p class="text-xs text-slate-500">Monthly factory dispatch &amp; MLM sales volume (₹ Lakhs)</p>
              </div>
              <span class="text-[11px] px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 font-medium">Live Sync</span>
            </div>
            <div class="relative h-72">
              <canvas id="revChart"></canvas>
            </div>
          </div>

          <div class="bg-white p-5 rounded-xl border border-slate-200">
            <div class="mb-4">
              <h2 class="text-sm font-semibold text-slate-900">Commission Pool Mix</h2>
              <p class="text-xs text-slate-500">Breakdown by bonus engine rule</p>
            </div>
            <div class="relative h-72">
              <canvas id="commChart"></canvas>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 class="text-sm font-semibold text-slate-900">Recent Gateway Orders</h2>
              <button type="button" onclick="switchTab('transactions')" class="text-xs font-medium text-teal-700 hover:underline">View All</button>
            </div>
            <div class="divide-y divide-slate-100">
              ${state.orders.slice(0, 4).map((o) => {
                const m = getMember(o.memberId);
                return `
                <div class="px-5 py-3 flex items-center justify-between text-xs">
                  <div>
                    <div class="font-semibold text-slate-900">${o.invoiceNo} • ${m ? m.name : o.memberId}</div>
                    <div class="text-slate-500">${o.paymentMethod} • +${o.totalBv} BV</div>
                  </div>
                  <div class="text-right">
                    <div class="font-bold text-slate-900 tabular-nums">${fmtINR(o.total)}</div>
                    <button type="button" onclick="openInvoiceModal('${o.id}')" class="text-[11px] text-teal-700 hover:underline">Invoice</button>
                  </div>
                </div>`;
              }).join('')}
            </div>
          </div>

          <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 class="text-sm font-semibold text-slate-900">Factory Floor Batches</h2>
              <button type="button" onclick="switchTab('manufacturing')" class="text-xs font-medium text-teal-700 hover:underline">Manage Plant</button>
            </div>
            <div class="divide-y divide-slate-100">
              ${state.productionBatches.slice(0, 4).map((b) => {
                const p = getProduct(b.productId);
                const badge = b.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : b.status === 'QC Testing' ? 'bg-amber-100 text-amber-800' : 'bg-sky-100 text-sky-800';
                return `
                <div class="px-5 py-3 flex items-center justify-between text-xs">
                  <div>
                    <div class="font-semibold text-slate-900">${b.id} — ${p ? p.sku : b.productId} (${b.qty} units)</div>
                    <div class="text-slate-500">Supervisor: ${b.supervisor} • ${b.stageDate}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-medium ${badge}">${b.status}</span>
                </div>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function initDashboardCharts() {
      Object.values(chartInstances).forEach((c) => c.destroy());
      chartInstances = {};
      if (typeof Chart === 'undefined') return;

      const revCtx = document.getElementById('revChart');
      if (revCtx) {
        const currentMonthRev = state.orders.reduce((s, o) => s + o.total, 0) / 100000;
        chartInstances.rev = new Chart(revCtx, {
          type: 'bar',
          data: {
            labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec (Live)'],
            datasets: [
              {
                label: 'Sales Revenue (₹ Lakhs)',
                data: [4.2, 5.8, 6.4, 7.9, 9.1, Number((8.5 + currentMonthRev).toFixed(2))],
                backgroundColor: '#0d9488',
                borderRadius: 6
              },
              {
                label: 'Units Manufactured',
                data: [18, 24, 29, 34, 41, state.productionBatches.reduce((s, b) => s + b.qty, 0)],
                type: 'line',
                borderColor: '#0f172a',
                backgroundColor: '#0f172a',
                tension: 0.35
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } },
            scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } }
          }
        });
      }

      const commCtx = document.getElementById('commChart');
      if (commCtx) {
        let direct = 0, binary = 0, gen = 0;
        state.commissions.forEach((c) => {
          if (c.type.includes('Direct')) direct += c.net;
          else if (c.type.includes('Binary')) binary += c.net;
          else gen += c.net;
        });
        chartInstances.comm = new Chart(commCtx, {
          type: 'doughnut',
          data: {
            labels: ['Direct Referral', 'Binary Matching', 'Level Generation'],
            datasets: [{
              data: [direct || 1, binary || 1, gen || 1],
              backgroundColor: ['#0d9488', '#4f46e5', '#f59e0b'],
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '66%',
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } }
          }
        });
      }
    }

    function renderManufacturing() {
      return `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Manufacturing Execution &amp; Bill of Materials (BOM)</h2>
            <p class="text-xs text-slate-500">Starting a batch deducts raw materials; passing QC adds finished appliances to Store stock.</p>
          </div>
          <button type="button" onclick="openNewBatchModal()" class="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shrink-0">
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>New Production Batch</span>
          </button>
        </div>

        <!-- Production Batches -->
        <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 class="text-sm font-semibold text-slate-900">Active &amp; Completed Work Orders</h3>
            <span class="text-xs text-slate-500">${state.productionBatches.length} batches</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th class="px-5 py-3 font-medium">Batch ID</th>
                  <th class="px-5 py-3 font-medium">Appliance SKU</th>
                  <th class="px-5 py-3 font-medium">Qty</th>
                  <th class="px-5 py-3 font-medium">Supervisor</th>
                  <th class="px-5 py-3 font-medium">Status</th>
                  <th class="px-5 py-3 font-medium text-right">Factory Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${state.productionBatches.map((b) => {
                  const p = getProduct(b.productId);
                  const badge = b.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : b.status === 'QC Testing' ? 'bg-amber-100 text-amber-800' : 'bg-sky-100 text-sky-800';
                  return `
                  <tr class="hover:bg-slate-50/70">
                    <td class="px-5 py-3 font-mono font-semibold text-slate-900">${b.id}</td>
                    <td class="px-5 py-3">
                      <div class="font-medium text-slate-900">${p ? p.name : b.productId}</div>
                      <div class="text-[11px] text-slate-500">${p ? p.sku : ''}</div>
                    </td>
                    <td class="px-5 py-3 font-semibold tabular-nums">${b.qty} units</td>
                    <td class="px-5 py-3 text-slate-600">${b.supervisor}</td>
                    <td class="px-5 py-3"><span class="px-2 py-0.5 rounded-full text-[11px] font-medium ${badge}">${b.status}</span></td>
                    <td class="px-5 py-3 text-right space-x-2">
                      <button type="button" onclick="openBomModal('${b.productId}')" class="text-slate-600 hover:text-slate-900 underline">BOM</button>
                      ${b.status === 'In Assembly' ? `<button type="button" onclick="advanceBatch('${b.id}')" class="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded font-medium">Move to QC</button>` : ''}
                      ${b.status === 'QC Testing' ? `<button type="button" onclick="advanceBatch('${b.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-medium">Pass QC &amp; Stock</button>` : ''}
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Raw Materials Inventory -->
        <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 class="text-sm font-semibold text-slate-900">Raw Material &amp; Component Warehouse</h3>
            <span class="text-xs text-slate-500">Auto-deducted on batch start</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th class="px-5 py-3 font-medium">Code</th>
                  <th class="px-5 py-3 font-medium">Component Name</th>
                  <th class="px-5 py-3 font-medium">In Stock</th>
                  <th class="px-5 py-3 font-medium">Unit Cost</th>
                  <th class="px-5 py-3 font-medium">Health</th>
                  <th class="px-5 py-3 font-medium text-right">Procurement</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${state.rawMaterials.map((rm) => {
                  const low = rm.stock <= rm.reorderLevel;
                  return `
                  <tr>
                    <td class="px-5 py-3 font-mono text-slate-600">${rm.id}</td>
                    <td class="px-5 py-3 font-medium text-slate-900">${rm.name}</td>
                    <td class="px-5 py-3 font-semibold tabular-nums">${rm.stock} ${rm.unit}</td>
                    <td class="px-5 py-3 tabular-nums text-slate-600">${fmtINR(rm.unitCost)}</td>
                    <td class="px-5 py-3">
                      <span class="px-2 py-0.5 rounded-full text-[11px] font-medium ${low ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}">
                        ${low ? 'Low Stock' : 'Optimal'}
                      </span>
                    </td>
                    <td class="px-5 py-3 text-right">
                      <button type="button" onclick="restockMaterial('${rm.id}', 50)" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded font-medium">+50 Restock</button>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function openBomModal(productId) {
      const p = getProduct(productId);
      if (!p) return;
      let bomCost = 0;
      const rows = p.bom.map((b) => {
        const rm = getRawMat(b.rmId);
        const cost = rm ? rm.unitCost * b.qty : 0;
        bomCost += cost;
        return `
          <tr class="border-b border-slate-100">
            <td class="py-2 font-medium text-slate-800">${rm ? rm.name : b.rmId}</td>
            <td class="py-2 text-right tabular-nums">${b.qty} ${rm ? rm.unit : ''}</td>
            <td class="py-2 text-right tabular-nums">${rm ? rm.stock : 0} avail</td>
            <td class="py-2 text-right tabular-nums font-medium">${fmtINR(cost)}</td>
          </tr>`;
      }).join('');

      openModal(`BOM Breakdown — ${p.sku}`, `
        <div class="space-y-3 text-xs">
          <div class="font-semibold text-slate-900">${p.name}</div>
          <table class="w-full text-left">
            <thead class="text-slate-500 border-b border-slate-200">
              <tr><th class="py-2">Component</th><th class="py-2 text-right">Req/Unit</th><th class="py-2 text-right">Warehouse</th><th class="py-2 text-right">Cost</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="flex justify-between pt-2 font-semibold text-slate-900">
            <span>Unit Manufacturing Cost (BOM)</span>
            <span class="tabular-nums">${fmtINR(bomCost)} (DP: ${fmtINR(p.dp)})</span>
          </div>
        </div>
      `);
    }

    function openNewBatchModal() {
      openModal('Start Manufacturing Batch', `
        <form id="new-batch-form" class="space-y-4 text-xs">
          <div>
            <label class="block font-medium text-slate-700 mb-1">Select Appliance Model</label>
            <select id="batch-prod" class="w-full border border-slate-300 rounded-lg px-3 py-2">
              ${state.products.map((p) => `<option value="${p.id}">${p.name} (Stock: ${p.stock})</option>`).join('')}
            </select>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">Batch Quantity</label>
              <input id="batch-qty" type="number" min="1" max="100" value="10" class="w-full border border-slate-300 rounded-lg px-3 py-2" required />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">Line Supervisor</label>
              <input id="batch-sup" type="text" value="Vikram Patel" class="w-full border border-slate-300 rounded-lg px-3 py-2" required />
            </div>
          </div>
          <p class="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
            Required BOM components will be automatically reserved and deducted from the Raw Material Warehouse.
          </p>
          <div class="flex justify-end gap-2">
            <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg text-slate-600 hover:bg-slate-100">Cancel</button>
            <button type="submit" class="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold">Launch Assembly</button>
          </div>
        </form>
      `);

      document.getElementById('new-batch-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const productId = document.getElementById('batch-prod').value;
        const qty = parseInt(document.getElementById('batch-qty').value, 10);
        const supervisor = document.getElementById('batch-sup').value.trim();
        const prod = getProduct(productId);
        if (!prod || qty <= 0) return;

        for (const req of prod.bom) {
          const rm = getRawMat(req.rmId);
          if (!rm || rm.stock < req.qty * qty) {
            showToast(`Insufficient ${rm ? rm.name : req.rmId}. Need ${req.qty * qty}, have ${rm ? rm.stock : 0}.`, 'error');
            return;
          }
        }
        prod.bom.forEach((req) => {
          const rm = getRawMat(req.rmId);
          rm.stock -= req.qty * qty;
        });

        state.productionBatches.unshift({
          id: 'BATCH-' + Math.floor(2604 + Math.random() * 900),
          productId,
          qty,
          status: 'In Assembly',
          stageDate: new Date().toISOString().slice(0, 10),
          qcPassRate: null,
          supervisor
        });
        saveState();
        closeModal();
        renderAll();
        showToast(`Batch started for ${qty}x ${prod.sku}. Raw materials deducted.`);
      });
    }

    function advanceBatch(batchId) {
      const b = state.productionBatches.find((x) => x.id === batchId);
      if (!b) return;
      if (b.status === 'In Assembly') {
        b.status = 'QC Testing';
        showToast(`${b.id} moved to Quality Control testing.`);
      } else if (b.status === 'QC Testing') {
        b.status = 'Completed';
        b.qcPassRate = 100;
        const p = getProduct(b.productId);
        if (p) p.stock += b.qty;
        showToast(`${b.id} passed QC! +${b.qty} units added to ${p ? p.sku : ''} Store stock.`);
      }
      saveState();
      renderAll();
    }

    function restockMaterial(rmId, qty) {
      const rm = getRawMat(rmId);
      if (!rm) return;
      rm.stock += qty;
      saveState();
      renderAll();
      showToast(`Restocked +${qty} ${rm.unit} of ${rm.name}.`);
    }

    function renderStore() {
      const categories = ['All', 'Cooling', 'Laundry', 'Kitchen'];
      const filtered = state.products.filter((p) => {
        const catOk = storeCategoryFilter === 'All' || p.category === storeCategoryFilter;
        const qOk = !storeSearchQuery || p.name.toLowerCase().includes(storeSearchQuery) || p.sku.toLowerCase().includes(storeSearchQuery);
        return catOk && qOk;
      });

      return `
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
          <div class="flex flex-wrap items-center gap-1.5">
            ${categories.map((cat) => `
              <button type="button" onclick="setStoreFilter('${cat}')" class="px-3 py-1.5 rounded-lg text-xs font-medium transition ${storeCategoryFilter === cat ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">${cat}</button>
            `).join('')}
          </div>
          <div class="relative w-full md:w-64">
            <i data-lucide="search" class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5"></i>
            <input id="store-search-input" type="text" value="${storeSearchQuery}" placeholder="Search appliances or SKU..." class="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          ${filtered.map((p) => `
            <div class="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-slate-300 transition">
              <div class="aspect-square bg-slate-100 relative overflow-hidden">
                <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" />
                <span class="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-slate-950/80 text-white text-[10px] font-semibold tracking-wide">${p.category}</span>
                <span class="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-teal-600 text-white text-[10px] font-bold">+${p.bv} BV</span>
              </div>
              <div class="p-4 flex-1 flex flex-col">
                <div class="text-[11px] font-mono text-slate-400">${p.sku} • HSN ${p.hsn}</div>
                <h3 class="text-sm font-semibold text-slate-900 mt-1 leading-snug">${p.name}</h3>
                <div class="mt-3 flex items-baseline gap-2">
                  <span class="text-lg font-bold text-slate-900 tabular-nums">${fmtINR(p.dp)}</span>
                  <span class="text-xs text-slate-400 line-through tabular-nums">${fmtINR(p.mrp)}</span>
                </div>
                <div class="mt-1 flex items-center justify-between text-[11px]">
                  <span class="${p.stock > 5 ? 'text-emerald-700' : 'text-rose-600'} font-medium">${p.stock} units in factory stock</span>
                  <span class="text-slate-500">${Math.round(p.warrantyMonths / 12)} Yr Warranty</span>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-100 flex gap-2">
                  <button type="button" onclick="addToCart('${p.id}', 1)" class="flex-1 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition flex items-center justify-center gap-1.5">
                    <i data-lucide="shopping-cart" class="w-3.5 h-3.5"></i>
                    <span>Add to Cart</span>
                  </button>
                  <button type="button" onclick="addToCart('${p.id}', 1); openCartDrawer();" class="py-2 px-3 rounded-lg border border-teal-600 text-teal-700 hover:bg-teal-50 text-xs font-semibold transition">
                    Buy
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    function setStoreFilter(cat) {
      storeCategoryFilter = cat;
      renderAll();
    }

    // =========================================================================
    // MLM BINARY TREE & MEMBER ENROLLMENT
    // =========================================================================
    function renderTreeNode(memberId, depth = 0) {
      const m = getMember(memberId);
      if (!m) {
        return `<div class="inline-flex flex-col items-center px-2">
          <div class="w-36 p-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center text-[11px] text-slate-400">Open Slot</div>
        </div>`;
      }
      const isSelected = selectedTreeMemberId === m.id;

      const leftSlot = m.leftChildId
        ? renderTreeNode(m.leftChildId, depth + 1)
        : `<div class="inline-flex flex-col items-center px-1.5">
             <button type="button" onclick="openEnrollModal('${m.id}', 'L')" class="w-32 p-2 rounded-xl border border-dashed border-teal-400 bg-teal-50/60 hover:bg-teal-100 text-teal-800 text-[11px] font-medium transition">+ Enroll Left</button>
           </div>`;

      const rightSlot = m.rightChildId
        ? renderTreeNode(m.rightChildId, depth + 1)
        : `<div class="inline-flex flex-col items-center px-1.5">
             <button type="button" onclick="openEnrollModal('${m.id}', 'R')" class="w-32 p-2 rounded-xl border border-dashed border-indigo-400 bg-indigo-50/60 hover:bg-indigo-100 text-indigo-800 text-[11px] font-medium transition">+ Enroll Right</button>
           </div>`;

      return `
        <div class="inline-flex flex-col items-center">
          <button type="button" onclick="selectTreeMember('${m.id}')" class="w-40 p-3 rounded-xl border text-left transition shadow-xs ${isSelected ? 'border-teal-600 bg-teal-50/70 ring-2 ring-teal-500/30' : 'border-slate-200 bg-white hover:border-slate-300'}">
            <div class="flex items-center justify-between gap-1">
              <span class="text-[10px] font-mono font-semibold text-slate-500">${m.id}</span>
              <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-white font-medium">${m.rank.split(' ')[0]}</span>
            </div>
            <div class="text-xs font-semibold text-slate-900 truncate mt-1">${m.name}</div>
            <div class="mt-1.5 grid grid-cols-2 gap-1 text-[10px] tabular-nums text-slate-600">
              <div class="bg-slate-100 px-1.5 py-0.5 rounded">L: ${m.leftBv.toLocaleString('en-IN')}</div>
              <div class="bg-slate-100 px-1.5 py-0.5 rounded">R: ${m.rightBv.toLocaleString('en-IN')}</div>
            </div>
          </button>
          ${depth < 2 ? `
            <div class="w-px h-5 bg-slate-300"></div>
            <div class="flex items-start justify-center gap-3 pt-3 border-t border-slate-300">
              ${leftSlot}
              ${rightSlot}
            </div>
          ` : ''}
        </div>
      `;
    }

    function renderNetwork() {
      const sel = getMember(selectedTreeMemberId) || state.members[0];
      const filteredMembers = state.members.filter((m) =>
        !networkSearchQuery || m.name.toLowerCase().includes(networkSearchQuery) || m.id.toLowerCase().includes(networkSearchQuery)
      );

      return `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Binary Placement Tree &amp; Distributor Network</h2>
            <p class="text-xs text-slate-500">Click any node to inspect Left/Right BV or click "+ Enroll" on an open leg.</p>
          </div>
          <button type="button" onclick="openEnrollModal('${sel.id}', '')" class="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shrink-0">
            <i data-lucide="user-plus" class="w-4 h-4"></i>
            <span>Enroll New Distributor</span>
          </button>
        </div>

        <div class="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <!-- Interactive Tree Canvas -->
          <div class="xl:col-span-2 bg-white rounded-xl border border-slate-200 p-5 overflow-x-auto">
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-semibold text-slate-700">Binary Genealogy View (Root: ${sel.id})</span>
              ${sel.parentId ? `<button type="button" onclick="selectTreeMember('${sel.parentId}')" class="text-xs text-teal-700 hover:underline font-medium">↑ Go Up One Level</button>` : ''}
            </div>
            <div class="min-w-[620px] flex justify-center py-2">
              ${renderTreeNode(sel.id, 0)}
            </div>
          </div>

          <!-- Selected Member Inspector -->
          <div class="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div class="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <div class="text-xs font-mono text-slate-500">${sel.id}</div>
                <h3 class="text-base font-bold text-slate-900">${sel.name}</h3>
                <div class="text-xs text-slate-500">${sel.city} • Joined ${sel.joinedAt}</div>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-800">${sel.rank}</span>
            </div>

            <div class="grid grid-cols-2 gap-3 text-xs">
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-slate-500">Left Leg BV</div>
                <div class="text-base font-bold text-slate-900 tabular-nums mt-0.5">${sel.leftBv.toLocaleString('en-IN')}</div>
                <div class="text-[11px] text-slate-400">Paid: ${sel.paidLeftBv.toLocaleString('en-IN')}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-slate-500">Right Leg BV</div>
                <div class="text-base font-bold text-slate-900 tabular-nums mt-0.5">${sel.rightBv.toLocaleString('en-IN')}</div>
                <div class="text-[11px] text-slate-400">Paid: ${sel.paidRightBv.toLocaleString('en-IN')}</div>
              </div>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div class="text-slate-500">Personal BV</div>
                <div class="text-base font-bold text-slate-900 tabular-nums mt-0.5">${sel.personalBv.toLocaleString('en-IN')}</div>
              </div>
              <div class="p-3 rounded-lg bg-teal-50 border border-teal-200">
                <div class="text-teal-700">E-Wallet Balance</div>
                <div class="text-base font-bold text-teal-900 tabular-nums mt-0.5">${fmtINR(sel.walletBalance)}</div>
              </div>
            </div>

            <div class="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
              <span class="text-slate-600">KYC Status: <strong class="${sel.kycVerified ? 'text-emerald-700' : 'text-amber-700'}">${sel.kycVerified ? 'Verified' : 'Pending'}</strong></span>
              <button type="button" onclick="toggleKyc('${sel.id}')" class="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 font-medium text-slate-800">Toggle KYC</button>
            </div>
          </div>
        </div>

        <!-- Member Directory -->
        <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div class="px-5 py-3.5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 class="text-sm font-semibold text-slate-900">Distributor Directory</h3>
            <input id="network-search-input" type="text" value="${networkSearchQuery}" placeholder="Filter by ID or name..." class="text-xs border border-slate-200 rounded-lg px-3 py-1.5 w-full sm:w-60 focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th class="px-5 py-3 font-medium">ID</th>
                  <th class="px-5 py-3 font-medium">Distributor</th>
                  <th class="px-5 py-3 font-medium">Sponsor</th>
                  <th class="px-5 py-3 font-medium">Rank</th>
                  <th class="px-5 py-3 font-medium">L / R BV</th>
                  <th class="px-5 py-3 font-medium">Wallet</th>
                  <th class="px-5 py-3 font-medium text-right">Inspect</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${filteredMembers.map((m) => `
                  <tr class="hover:bg-slate-50/70">
                    <td class="px-5 py-3 font-mono font-semibold text-slate-800">${m.id}</td>
                    <td class="px-5 py-3">
                      <div class="font-medium text-slate-900">${m.name}</div>
                      <div class="text-[11px] text-slate-500">${m.phone} • ${m.city}</div>
                    </td>
                    <td class="px-5 py-3 text-slate-600">${m.sponsorId || 'ROOT'} ${m.leg ? `(${m.leg})` : ''}</td>
                    <td class="px-5 py-3 font-medium text-slate-800">${m.rank}</td>
                    <td class="px-5 py-3 tabular-nums text-slate-700">${m.leftBv.toLocaleString('en-IN')} / ${m.rightBv.toLocaleString('en-IN')}</td>
                    <td class="px-5 py-3 tabular-nums font-semibold text-teal-700">${fmtINR(m.walletBalance)}</td>
                    <td class="px-5 py-3 text-right">
                      <button type="button" onclick="selectTreeMember('${m.id}')" class="text-teal-700 hover:underline font-medium">View Tree</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function selectTreeMember(id) {
      selectedTreeMemberId = id;
      renderAll();
    }

    function toggleKyc(id) {
      const m = getMember(id);
      if (!m) return;
      m.kycVerified = !m.kycVerified;
      saveState();
      renderAll();
      showToast(`${m.name} KYC marked as ${m.kycVerified ? 'Verified' : 'Pending'}.`);
    }

    function openEnrollModal(defaultParentId, defaultLeg) {
      openModal('Enroll New Distributor + Joining Kit', `
        <form id="enroll-form" class="space-y-3.5 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">Full Name</label>
              <input id="en-name" type="text" placeholder="e.g. Amit Kumar" class="w-full border border-slate-300 rounded-lg px-3 py-2" required />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">Phone Number</label>
              <input id="en-phone" type="text" placeholder="+91 98100 00000" class="w-full border border-slate-300 rounded-lg px-3 py-2" required />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">City &amp; State</label>
              <input id="en-city" type="text" value="Noida, UP" class="w-full border border-slate-300 rounded-lg px-3 py-2" required />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">Placement Parent</label>
              <select id="en-parent" class="w-full border border-slate-300 rounded-lg px-3 py-2">
                ${state.members.map((m) => `<option value="${m.id}" ${m.id === defaultParentId ? 'selected' : ''}>${m.name} (${m.id})</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">Binary Leg</label>
              <select id="en-leg" class="w-full border border-slate-300 rounded-lg px-3 py-2">
                <option value="L" ${defaultLeg === 'L' ? 'selected' : ''}>Left Leg (L)</option>
                <option value="R" ${defaultLeg === 'R' ? 'selected' : ''}>Right Leg (R)</option>
              </select>
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">Joining Appliance Kit</label>
              <select id="en-kit" class="w-full border border-slate-300 rounded-lg px-3 py-2">
                ${state.products.map((p) => `<option value="${p.id}">${p.sku} — ${fmtINR(p.dp)} (+${p.bv} BV)</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg text-slate-600 hover:bg-slate-100">Cancel</button>
            <button type="submit" class="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold">Proceed to Kit Payment</button>
          </div>
        </form>
      `);

      document.getElementById('enroll-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('en-name').value.trim();
        const phone = document.getElementById('en-phone').value.trim();
        const city = document.getElementById('en-city').value.trim();
        const parentId = document.getElementById('en-parent').value;
        const leg = document.getElementById('en-leg').value;
        const kitId = document.getElementById('en-kit').value;

        const parent = getMember(parentId);
        const kit = getProduct(kitId);
        if (!parent || !kit) return;

        let targetParent = parent;
        while ((leg === 'L' && targetParent.leftChildId) || (leg === 'R' && targetParent.rightChildId)) {
          const nextId = leg === 'L' ? targetParent.leftChildId : targetParent.rightChildId;
          targetParent = getMember(nextId);
        }

        const totalWithGst = kit.dp + Math.round(kit.dp * 0.18);
        closeModal();

        openPaymentGatewayModal({
          amount: totalWithGst,
          description: `Distributor Onboarding: ${name} (${kit.sku})`,
          buyerId: parentId,
          onSuccess: ({ method, txnId, address }) => {
            const newId = 'VC-' + (1001 + state.members.length);
            const newMember = {
              id: newId,
              name,
              phone,
              email: name.toLowerCase().replace(/\s+/g, '.') + '@voltcraft.in',
              city,
              rank: 'Distributor',
              sponsorId: parentId,
              parentId: targetParent.id,
              leg,
              leftChildId: null,
              rightChildId: null,
              personalBv: 0,
              leftBv: 0,
              rightBv: 0,
              paidLeftBv: 0,
              paidRightBv: 0,
              walletBalance: 0,
              kycVerified: false,
              joinedAt: new Date().toISOString().slice(0, 10)
            };
            if (leg === 'L') targetParent.leftChildId = newId;
            else targetParent.rightChildId = newId;
            state.members.push(newMember);

            if (kit.stock > 0) kit.stock -= 1;
            const orderId = 'ORD-' + Math.floor(9050 + Math.random() * 900);
            state.orders.unshift({
              id: orderId,
              invoiceNo: 'VC/26-27/0' + (state.orders.length + 43),
              memberId: newId,
              items: [{ productId: kit.id, name: kit.name, qty: 1, dp: kit.dp, bv: kit.bv }],
              subtotal: kit.dp,
              gst: Math.round(kit.dp * 0.18),
              total: totalWithGst,
              totalBv: kit.bv,
              paymentMethod: method,
              gatewayTxnId: txnId,
              status: 'Paid',
              date: new Date().toISOString().slice(0, 16).replace('T', ' '),
              shippingAddress: address
            });

            propagateBvUpTree(newId, kit.bv);
            distributeOrderCommissions(newId, orderId, kit.bv);

            selectedTreeMemberId = targetParent.id;
            saveState();
            renderAll();
            showToast(`${name} (${newId}) enrolled on ${targetParent.id}'s ${leg} leg! Commissions credited.`);
          }
        });
      });
    }

    // =========================================================================
    // COMMISSIONS, PLAN CONFIG & E-WALLET PAYOUTS
    // =========================================================================
    function renderPayouts() {
      const cfg = state.planConfig;
      const activeMember = getMember(state.activeMemberId) || state.members[0];

      return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <!-- Plan Configurator -->
          <div class="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="text-sm font-semibold text-slate-900">MLM Commission Rules</h2>
              <span class="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">Live Engine</span>
            </div>
            <form id="plan-config-form" class="space-y-3 text-xs">
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-slate-600 mb-1">Direct Referral (%)</label>
                  <input id="cfg-direct" type="number" value="${cfg.directReferralPct}" min="1" max="40" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 tabular-nums" />
                </div>
                <div>
                  <label class="block text-slate-600 mb-1">Binary Match (%)</label>
                  <input id="cfg-binary" type="number" value="${cfg.binaryMatchPct}" min="1" max="40" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 tabular-nums" />
                </div>
                <div>
                  <label class="block text-slate-600 mb-1">TDS Deduction (%)</label>
                  <input id="cfg-tds" type="number" value="${cfg.tdsPct}" min="0" max="20" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 tabular-nums" />
                </div>
                <div>
                  <label class="block text-slate-600 mb-1">Admin Fee (%)</label>
                  <input id="cfg-admin" type="number" value="${cfg.adminChargePct}" min="0" max="20" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 tabular-nums" />
                </div>
              </div>
              <div class="flex gap-2 pt-1">
                <button type="submit" class="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold">Save Rules</button>
                <button type="button" onclick="runBinaryClosing()" class="flex-1 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold">Run Binary Closing</button>
              </div>
            </form>
          </div>

          <!-- E-Wallet Withdrawal Request -->
          <div class="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 class="text-sm font-semibold text-slate-900">E-Wallet Withdrawals &amp; Bank/UPI Disbursements</h2>
                <p class="text-xs text-slate-500">Request payouts from earned commission wallet or approve pending transfers.</p>
              </div>
              <button type="button" onclick="openWithdrawalModal('${activeMember.id}')" class="px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-lg shrink-0">
                + Request Withdrawal (${activeMember.id})
              </button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                  <tr>
                    <th class="py-2.5 px-3 font-medium">Req ID</th>
                    <th class="py-2.5 px-3 font-medium">Member</th>
                    <th class="py-2.5 px-3 font-medium">Destination</th>
                    <th class="py-2.5 px-3 font-medium">Amount</th>
                    <th class="py-2.5 px-3 font-medium">Status</th>
                    <th class="py-2.5 px-3 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${state.withdrawals.map((w) => {
                    const m = getMember(w.memberId);
                    const badge = w.status === 'Disbursed' ? 'bg-emerald-100 text-emerald-800' : w.status === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800';
                    return `
                    <tr>
                      <td class="py-2.5 px-3 font-mono font-medium">${w.id}</td>
                      <td class="py-2.5 px-3 font-medium text-slate-900">${m ? m.name : w.memberId}</td>
                      <td class="py-2.5 px-3 text-slate-600">${w.method}</td>
                      <td class="py-2.5 px-3 font-bold tabular-nums">${fmtINR(w.amount)}</td>
                      <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded-full text-[11px] font-medium ${badge}">${w.status}</span></td>
                      <td class="py-2.5 px-3 text-right space-x-1.5">
                        ${w.status === 'Pending' ? `
                          <button type="button" onclick="processWithdrawal('${w.id}', 'Disbursed')" class="px-2 py-1 bg-emerald-600 text-white rounded hover:bg-emerald-700 font-medium">Disburse</button>
                          <button type="button" onclick="processWithdrawal('${w.id}', 'Rejected')" class="px-2 py-1 bg-slate-200 text-slate-700 rounded hover:bg-slate-300 font-medium">Reject</button>
                        ` : '<span class="text-slate-400">Settled</span>'}
                      </td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Commission Ledger -->
        <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div class="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 class="text-sm font-semibold text-slate-900">Itemized Commission Ledger</h3>
            <span class="text-xs text-slate-500">${state.commissions.length} payouts logged</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th class="px-5 py-3 font-medium">Date</th>
                  <th class="px-5 py-3 font-medium">Beneficiary</th>
                  <th class="px-5 py-3 font-medium">Bonus Type</th>
                  <th class="px-5 py-3 font-medium">Source</th>
                  <th class="px-5 py-3 font-medium text-right">Gross</th>
                  <th class="px-5 py-3 font-medium text-right">TDS + Fee</th>
                  <th class="px-5 py-3 font-medium text-right">Net Credited</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${state.commissions.map((c) => {
                  const m = getMember(c.memberId);
                  return `
                  <tr>
                    <td class="px-5 py-3 text-slate-500">${c.date}</td>
                    <td class="px-5 py-3 font-medium text-slate-900">${m ? m.name : c.memberId} (${c.memberId})</td>
                    <td class="px-5 py-3 text-slate-700">${c.type}</td>
                    <td class="px-5 py-3 font-mono text-slate-500">${c.orderId}</td>
                    <td class="px-5 py-3 text-right tabular-nums">${fmtINR(c.gross)}</td>
                    <td class="px-5 py-3 text-right tabular-nums text-rose-600">-${fmtINR(c.tds + c.admin)}</td>
                    <td class="px-5 py-3 text-right tabular-nums font-bold text-emerald-700">+${fmtINR(c.net)}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function openWithdrawalModal(memberId) {
      const m = getMember(memberId);
      if (!m) return;
      openModal('Request E-Wallet Payout', `
        <form id="wd-form" class="space-y-4 text-xs">
          <div class="p-3 rounded-lg bg-teal-50 border border-teal-200 flex justify-between items-center">
            <span class="text-teal-800 font-medium">${m.name} (${m.id})</span>
            <span class="font-bold text-teal-900 tabular-nums">Available: ${fmtINR(m.walletBalance)}</span>
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">Withdrawal Amount (₹)</label>
            <input id="wd-amount" type="number" min="500" max="${m.walletBalance}" value="${Math.min(2000, m.walletBalance)}" class="w-full border border-slate-300 rounded-lg px-3 py-2" required />
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">UPI ID or Bank IMPS Account</label>
            <input id="wd-dest" type="text" value="UPI: ${m.name.split(' ')[0].toLowerCase()}@okhdfcbank" class="w-full border border-slate-300 rounded-lg px-3 py-2" required />
          </div>
          <div class="flex justify-end gap-2">
            <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg text-slate-600 hover:bg-slate-100">Cancel</button>
            <button type="submit" class="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold">Submit Payout Request</button>
          </div>
        </form>
      `);

      document.getElementById('wd-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const amt = Number(document.getElementById('wd-amount').value);
        const dest = document.getElementById('wd-dest').value.trim();
        if (amt <= 0 || amt > m.walletBalance) {
          showToast('Invalid withdrawal amount.', 'error');
          return;
        }
        m.walletBalance -= amt;
        state.withdrawals.unshift({
          id: 'WD-' + Math.floor(303 + Math.random() * 900),
          memberId: m.id,
          amount: amt,
          method: dest,
          status: 'Pending',
          date: new Date().toISOString().slice(0, 10)
        });
        saveState();
        closeModal();
        renderAll();
        showToast(`Withdrawal request for ${fmtINR(amt)} submitted.`);
      });
    }

    function processWithdrawal(wdId, newStatus) {
      const w = state.withdrawals.find((x) => x.id === wdId);
      if (!w || w.status !== 'Pending') return;
      w.status = newStatus;
      if (newStatus === 'Rejected') {
        const m = getMember(w.memberId);
        if (m) m.walletBalance += w.amount;
      }
      saveState();
      renderAll();
      showToast(`Payout ${w.id} marked as ${newStatus}.`);
    }

    // =========================================================================
    // PAYMENTS & GST INVOICES + WARRANTY & SERVICE
    // =========================================================================
    function renderTransactions() {
      return `
        <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 class="text-sm font-semibold text-slate-900">Payment Gateway Ledger &amp; GST Invoices</h2>
              <p class="text-xs text-slate-500">All UPI, Card, NetBanking &amp; E-Wallet transactions with 18% GST tax invoices.</p>
            </div>
            <button type="button" onclick="switchTab('store')" class="px-3.5 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800">+ New Order</button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th class="px-5 py-3 font-medium">Invoice / Order</th>
                  <th class="px-5 py-3 font-medium">Member</th>
                  <th class="px-5 py-3 font-medium">Gateway Txn ID</th>
                  <th class="px-5 py-3 font-medium">Method</th>
                  <th class="px-5 py-3 font-medium text-right">BV</th>
                  <th class="px-5 py-3 font-medium text-right">Total (incl. GST)</th>
                  <th class="px-5 py-3 font-medium text-right">Invoice</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${state.orders.map((o) => {
                  const m = getMember(o.memberId);
                  return `
                  <tr class="hover:bg-slate-50/70">
                    <td class="px-5 py-3">
                      <div class="font-semibold text-slate-900">${o.invoiceNo}</div>
                      <div class="text-[11px] text-slate-500">${o.date}</div>
                    </td>
                    <td class="px-5 py-3 font-medium text-slate-800">${m ? m.name : o.memberId}</td>
                    <td class="px-5 py-3 font-mono text-slate-600">${o.gatewayTxnId}</td>
                    <td class="px-5 py-3 text-slate-700">${o.paymentMethod}</td>
                    <td class="px-5 py-3 text-right tabular-nums text-teal-700 font-semibold">+${o.totalBv}</td>
                    <td class="px-5 py-3 text-right tabular-nums font-bold text-slate-900">${fmtINR(o.total)}</td>
                    <td class="px-5 py-3 text-right">
                      <button type="button" onclick="openInvoiceModal('${o.id}')" class="px-2.5 py-1 rounded bg-teal-50 text-teal-800 hover:bg-teal-100 font-medium">View / Print</button>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function renderWarranty() {
      return `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
          <div>
            <h2 class="text-sm font-semibold text-slate-900">Appliance Serial Tracking &amp; Service Desk</h2>
            <p class="text-xs text-slate-500">Every unit sold generates a factory serial number with warranty expiry and installation/repair tickets.</p>
          </div>
          <button type="button" onclick="openServiceTicketModal()" class="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shrink-0">+ Raise Service Ticket</button>
        </div>

        <div class="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th class="px-5 py-3 font-medium">Serial Number</th>
                  <th class="px-5 py-3 font-medium">Appliance</th>
                  <th class="px-5 py-3 font-medium">Owner</th>
                  <th class="px-5 py-3 font-medium">Warranty Valid Till</th>
                  <th class="px-5 py-3 font-medium">Ticket / Issue</th>
                  <th class="px-5 py-3 font-medium text-right">Service Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${state.warranties.map((w) => {
                  const p = getProduct(w.productId);
                  const m = getMember(w.memberId);
                  return `
                  <tr>
                    <td class="px-5 py-3 font-mono font-semibold text-slate-900">${w.serial}</td>
                    <td class="px-5 py-3 font-medium text-slate-800">${p ? p.name : w.productId}</td>
                    <td class="px-5 py-3 text-slate-600">${m ? m.name : w.memberId}</td>
                    <td class="px-5 py-3 tabular-nums text-slate-600">${w.expiryDate}</td>
                    <td class="px-5 py-3 text-slate-600">${w.issue}</td>
                    <td class="px-5 py-3 text-right">
                      <select onchange="updateWarrantyStatus('${w.serial}', this.value)" class="text-xs border border-slate-200 rounded-md px-2 py-1 bg-slate-50">
                        ${['Registered (Active)', 'Technician Assigned', 'Resolved'].map((st) => `<option ${w.ticketStatus === st ? 'selected' : ''}>${st}</option>`).join('')}
                      </select>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function openServiceTicketModal() {
      openModal('Raise Installation / Warranty Ticket', `
        <form id="ticket-form" class="space-y-4 text-xs">
          <div>
            <label class="block font-medium text-slate-700 mb-1">Select Appliance Serial</label>
            <select id="tk-serial" class="w-full border border-slate-300 rounded-lg px-3 py-2">
              ${state.warranties.map((w) => `<option value="${w.serial}">${w.serial} (${getProduct(w.productId)?.sku || w.productId})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">Service / Issue Description</label>
            <input id="tk-issue" type="text" placeholder="e.g. Requesting demo &amp; installation" class="w-full border border-slate-300 rounded-lg px-3 py-2" required />
          </div>
          <div class="flex justify-end gap-2">
            <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg text-slate-600 hover:bg-slate-100">Cancel</button>
            <button type="submit" class="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold">Assign Technician</button>
          </div>
        </form>
      `);
      document.getElementById('ticket-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const serial = document.getElementById('tk-serial').value;
        const issue = document.getElementById('tk-issue').value.trim();
        const w = state.warranties.find((x) => x.serial === serial);
        if (w) {
          w.issue = issue;
          w.ticketStatus = 'Technician Assigned';
          saveState();
          closeModal();
          renderAll();
          showToast(`Service ticket assigned for ${serial}.`);
        }
      });
    }

    function updateWarrantyStatus(serial, status) {
      const w = state.warranties.find((x) => x.serial === serial);
      if (w) {
        w.ticketStatus = status;
        saveState();
        showToast(`${serial} updated to ${status}.`);
      }
    }

    // =========================================================================
    // APP SHELL & ROUTING
    // =========================================================================
    const TAB_META = {
      dashboard: ['Executive Overview', 'Real-time manufacturing output, binary network BV, and payment gateway ledger'],
      manufacturing: ['Manufacturing & BOM', 'Raw material inventory, production work orders, and QC stock release'],
      store: ['Appliance Store', 'Distributor & customer e-commerce with live factory stock and BV'],
      network: ['MLM Binary Tree', 'Interactive placement genealogy, rank progression, and onboarding'],
      payouts: ['Commissions & Wallet', 'Configurable bonus engine, binary closing, and bank/UPI withdrawals'],
      transactions: ['Payments & GST Invoices', 'Razorpay-style gateway ledger and printable 18% GST tax invoices'],
      warranty: ['Warranty & Service', 'Serial number tracking, installation requests, and service desk']
    };

    function switchTab(tab) {
      state.activeTab = tab;
      saveState();
      renderAll();
      document.getElementById('sidebar').classList.add('hidden');
      document.getElementById('sidebar').classList.remove('fixed', 'inset-y-0', 'left-0');
    }

    function openCartDrawer() {
      updateCartUI();
      document.getElementById('cart-drawer').classList.remove('hidden');
    }

    function renderAll() {
      const isAdmin = state.role === 'admin';
      const adminBtn = document.getElementById('role-admin-btn');
      const distBtn = document.getElementById('role-dist-btn');
      adminBtn.className = `px-2 py-1.5 text-xs font-medium rounded-md transition ${isAdmin ? 'bg-teal-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-white'}`;
      distBtn.className = `px-2 py-1.5 text-xs font-medium rounded-md transition ${!isAdmin ? 'bg-teal-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-white'}`;

      const activeMember = getMember(state.activeMemberId) || state.members[0];
      document.getElementById('active-user-name').textContent = isAdmin ? 'Plant Admin' : activeMember.name;
      document.getElementById('active-user-sub').textContent = isAdmin ? 'Factory & Payout Control' : `${activeMember.id} • ${activeMember.rank}`;
      document.getElementById('topbar-wallet').textContent = fmtINR(
        isAdmin ? state.members.reduce((s, m) => s + m.walletBalance, 0) : activeMember.walletBalance
      );

      const distWrap = document.getElementById('dist-selector-wrap');
      const distSelect = document.getElementById('dist-switcher');
      if (isAdmin) {
        distWrap.classList.add('hidden');
        distWrap.classList.remove('flex');
      } else {
        distWrap.classList.remove('hidden');
        distWrap.classList.add('flex');
        distSelect.innerHTML = state.members.map((m) => `<option value="${m.id}" ${m.id === state.activeMemberId ? 'selected' : ''}>${m.name} (${m.id})</option>`).join('');
      }

      document.querySelectorAll('.nav-item').forEach((btn) => {
        const active = btn.dataset.tab === state.activeTab;
        btn.className = `nav-item w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition ${active ? 'bg-slate-800/90 text-white font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`;
      });

      const meta = TAB_META[state.activeTab] || TAB_META.dashboard;
      document.getElementById('page-title').textContent = meta[0];
      document.getElementById('page-subtitle').textContent = meta[1];

      const main = document.getElementById('main-content');
      if (state.activeTab === 'dashboard') {
        main.innerHTML = renderDashboard();
        initDashboardCharts();
      } else if (state.activeTab === 'manufacturing') {
        main.innerHTML = renderManufacturing();
      } else if (state.activeTab === 'store') {
        main.innerHTML = renderStore();
        const sInput = document.getElementById('store-search-input');
        if (sInput) {
          sInput.addEventListener('input', (e) => {
            storeSearchQuery = e.target.value.toLowerCase();
            renderAll();
            const el = document.getElementById('store-search-input');
            if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
          });
        }
      } else if (state.activeTab === 'network') {
        main.innerHTML = renderNetwork();
        const nInput = document.getElementById('network-search-input');
        if (nInput) {
          nInput.addEventListener('input', (e) => {
            networkSearchQuery = e.target.value.toLowerCase();
            renderAll();
            const el = document.getElementById('network-search-input');
            if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
          });
        }
      } else if (state.activeTab === 'payouts') {
        main.innerHTML = renderPayouts();
        const cfgForm = document.getElementById('plan-config-form');
        if (cfgForm) {
          cfgForm.addEventListener('submit', (e) => {
            e.preventDefault();
            state.planConfig.directReferralPct = Number(document.getElementById('cfg-direct').value);
            state.planConfig.binaryMatchPct = Number(document.getElementById('cfg-binary').value);
            state.planConfig.tdsPct = Number(document.getElementById('cfg-tds').value);
            state.planConfig.adminChargePct = Number(document.getElementById('cfg-admin').value);
            saveState();
            showToast('MLM commission percentages updated!');
          });
        }
      } else if (state.activeTab === 'transactions') {
        main.innerHTML = renderTransactions();
      } else if (state.activeTab === 'warranty') {
        main.innerHTML = renderWarranty();
      }

      updateCartUI();
      lucide.createIcons();
    }

    window.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('.nav-item').forEach((btn) => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });
      document.getElementById('role-admin-btn').addEventListener('click', () => {
        state.role = 'admin';
        saveState();
        renderAll();
      });
      document.getElementById('role-dist-btn').addEventListener('click', () => {
        state.role = 'distributor';
        saveState();
        renderAll();
      });
      document.getElementById('dist-switcher').addEventListener('change', (e) => {
        state.activeMemberId = e.target.value;
        saveState();
        renderAll();
      });

      document.getElementById('desktop-cart-btn').addEventListener('click', openCartDrawer);
      document.getElementById('mobile-cart-btn').addEventListener('click', openCartDrawer);
      document.getElementById('close-cart-btn').addEventListener('click', () => document.getElementById('cart-drawer').classList.add('hidden'));
      document.getElementById('cart-backdrop').addEventListener('click', () => document.getElementById('cart-drawer').classList.add('hidden'));
      document.getElementById('proceed-checkout-btn').addEventListener('click', completeCartCheckout);

      document.getElementById('modal-close-btn').addEventListener('click', closeModal);
      document.getElementById('modal-root').addEventListener('click', (e) => {
        if (e.target.id === 'modal-root') closeModal();
      });

      document.getElementById('mobile-menu-btn').addEventListener('click', () => {
        const sb = document.getElementById('sidebar');
        sb.classList.remove('hidden');
        sb.classList.add('fixed', 'inset-y-0', 'left-0', 'flex', 'flex-col', 'w-64');
      });
      document.getElementById('close-sidebar-btn').addEventListener('click', () => {
        const sb = document.getElementById('sidebar');
        sb.classList.add('hidden');
        sb.classList.remove('fixed', 'inset-y-0', 'left-0');
      });

      document.getElementById('reset-demo-btn').addEventListener('click', () => {
        openModal('Reset Demo Data?', `
          <p class="text-xs text-slate-600 mb-4">This restores factory stock, member binary tree, orders, and wallet balances to their initial state.</p>
          <div class="flex justify-end gap-2">
            <button type="button" onclick="closeModal()" class="px-3.5 py-2 text-xs rounded-lg text-slate-600 hover:bg-slate-100">Cancel</button>
            <button type="button" id="confirm-reset-btn" class="px-4 py-2 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700">Reset All</button>
          </div>
        `, 'max-w-sm');
        document.getElementById('confirm-reset-btn').addEventListener('click', () => {
          state = JSON.parse(JSON.stringify(DEFAULT_DATA));
          selectedTreeMemberId = 'VC-1001';
          saveState();
          closeModal();
          renderAll();
          showToast('Demo data reset to initial factory & MLM state.');
        });
      });

      renderAll();
    });