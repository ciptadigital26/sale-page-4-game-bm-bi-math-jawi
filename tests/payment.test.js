import test from 'node:test';
import assert from 'node:assert/strict';
import { markPaid, cancelOrder, publicOrder, statusUrlFor } from '../api/_lib/orders.js';

/** Pangkalan data tiruan minimum (meniru API supabase-js yang digunakan). */
function fakeDb(tables) {
  return {
    from(name) {
      const rows = tables[name];
      let filters = [];
      let patch = null;
      const apply = () => rows.filter((r) => filters.every((f) => f(r)));
      const q = {
        select() { return q; },
        eq(k, v) { filters.push((r) => r[k] === v); return q; },
        in(k, vs) { filters.push((r) => vs.includes(r[k])); return q; },
        update(p) { patch = p; return q; },
        maybeSingle: async () => ({ data: apply()[0] || null }),
        single: async () => ({ data: apply()[0] || null }),
        then(resolve) {
          const matched = apply();
          if (patch) matched.forEach((r) => Object.assign(r, patch));
          resolve({ data: matched.map((r) => ({ ...r })), error: null });
        }
      };
      return q;
    }
  };
}

function setup() {
  return {
    orders: [{
      id: 'o1', ref: 'CD-1', access_token: 't', customer_name: 'Ali', email: 'a@b.com', status: 'PENDING',
      total: 19.9, includes_combo: false, delivery_status: 'NOT_SENT',
      items: [{ id: 'bahasa-melayu', name: 'Game Bahasa Melayu', price: 19.9, productIds: ['bahasa-melayu'] }]
    }],
    products: [
      { id: 'bahasa-melayu', name: 'Bahasa Melayu', kind: 'game', levels: 30 },
      { id: 'jawi', name: 'Jawi', kind: 'game', levels: 30 }
    ],
    product_links: [
      { product_id: 'bahasa-melayu', game_url: 'https://play/bm' },
      { product_id: 'jawi', game_url: 'https://play/jawi' }
    ],
    settings: []
  };
}

test('markPaid: PENDING → PAID, akses HANYA produk yang dibeli', async () => {
  delete process.env.RESEND_API_KEY;
  const t = setup();
  const sb = fakeDb(t);
  const { order, changed } = await markPaid(sb, { ...t.orders[0] }, 'https://site/pesanan', { note: 'DuitNow' });
  assert.equal(changed, true);
  assert.equal(order.status, 'PAID');
  assert.equal(t.orders[0].status, 'PAID');
  assert.equal(t.orders[0].payment_note, 'DuitNow');
  assert.ok(t.orders[0].paid_at);
  assert.equal(t.orders[0].delivery_status, 'EMAIL_NOT_CONFIGURED');
  const pub = await publicOrder(sb, t.orders[0]);
  assert.deepEqual(pub.access.map((a) => a.url), ['https://play/bm']);
  assert.equal(pub.access_token, undefined);
});

test('markPaid: pesanan belum dibayar tidak dedahkan pautan', async () => {
  const t = setup();
  const pub = await publicOrder(fakeDb(t), t.orders[0]);
  assert.equal(pub.status, 'PENDING');
  assert.equal(pub.access, undefined);
});

test('markPaid: tiada kemas kini / e-mel berganda jika sudah PAID', async () => {
  const t = setup();
  const sb = fakeDb(t);
  const stale = { ...t.orders[0] };
  await markPaid(sb, { ...t.orders[0] }, 'x');
  t.orders[0].delivery_status = 'SENT_MARKER';
  // Klik kedua dengan data lama (masih PENDING di pelayar admin)
  const second = await markPaid(sb, stale, 'x');
  assert.equal(second.changed, false);
  assert.equal(second.order.status, 'PAID');
  assert.equal(t.orders[0].delivery_status, 'SENT_MARKER');
});

test('cancelOrder: hanya PENDING boleh dibatalkan', async () => {
  const t = setup();
  const sb = fakeDb(t);
  assert.equal((await cancelOrder(sb, { ...t.orders[0] })).changed, true);
  assert.equal(t.orders[0].status, 'CANCELLED');
  const again = await markPaid(sb, { ...t.orders[0] }, 'x');
  assert.equal(again.changed, false);
  assert.equal(t.orders[0].status, 'CANCELLED');
});

test('statusUrlFor: menuju halaman /pesanan', () => {
  assert.equal(statusUrlFor('https://a.my', { ref: 'CD-1', access_token: 't+/' }), 'https://a.my/pesanan?ref=CD-1&t=t%2B%2F');
});
