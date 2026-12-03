import test from 'node:test';
import assert from 'node:assert/strict';
import { getComboPricing, buildOrderLines, validateCustomer, normalizePhone } from '../shared/pricing.js';
import { DEFAULT_PRODUCTS, DEFAULT_SETTINGS } from '../shared/defaults.js';

const products = DEFAULT_PRODUCTS;
const combo = DEFAULT_SETTINGS.combo;

test('harga Combo mengikut spesifikasi', () => {
  const p = getComboPricing(combo, products);
  assert.equal(p.original, 79.6);
  assert.equal(p.price, 59.9);
  assert.equal(p.savings, 19.7);
  assert.equal(p.gameCount, 5);
  assert.equal(p.totalLevels, 150);
});

test('harga promosi hanya apabila diaktifkan', () => {
  assert.equal(getComboPricing({ ...combo, promoActive: true }, products).price, 49.9);
  assert.equal(getComboPricing({ ...combo, promoActive: false }, products).price, 59.9);
});

test('Combo + game yang sudah termasuk tidak dicaj dua kali', () => {
  const r = buildOrderLines({ productIds: ['matematik', 'jawi'], combo: true }, products, combo);
  assert.equal(r.ok, true);
  assert.equal(r.lines.length, 1);
  assert.equal(r.totalCents, 5990);
  assert.deepEqual(r.lines[0].productIds.sort(), ['bahasa-inggeris', 'bahasa-melayu', 'haiwan-manjali', 'jawi', 'matematik']);
});

test('game individu hanya memberi akses kepada game itu', () => {
  const r = buildOrderLines({ productIds: ['bahasa-melayu'], combo: false }, products, combo);
  assert.equal(r.totalCents, 1990);
  assert.deepEqual(r.lines[0].productIds, ['bahasa-melayu']);
});

test('produk bonus/tidak aktif/tidak wujud ditolak', () => {
  assert.equal(buildOrderLines({ productIds: ['haiwan-manjali'] }, products, combo).ok, false);
  assert.equal(buildOrderLines({ productIds: ['tiada'] }, products, combo).ok, false);
  const inactive = products.map((p) => (p.id === 'jawi' ? { ...p, active: false } : p));
  assert.equal(buildOrderLines({ productIds: ['jawi'] }, inactive, combo).ok, false);
  assert.equal(buildOrderLines({ productIds: [], combo: true }, products, { ...combo, active: false }).ok, false);
  assert.equal(buildOrderLines({ productIds: [] }, products, combo).ok, false);
});

test('jumlah tanpa ralat titik terapung', () => {
  const r = buildOrderLines({ productIds: ['bahasa-melayu', 'bahasa-inggeris', 'matematik'] }, products, combo);
  assert.equal(r.totalCents, 5970);
});

test('validasi pelanggan & telefon', () => {
  assert.equal(normalizePhone('+60 12-345 6789'), '0123456789');
  assert.equal(validateCustomer({ name: 'Ahmad Ismail', email: 'A@B.com', phone: '011-2345 6789' }).valid, true);
  assert.equal(validateCustomer({ name: 'Ahmad Ismail', email: 'A@B.com', phone: '011-2345 6789' }).value.email, 'a@b.com');
  assert.equal(validateCustomer({ name: 'Ah', email: 'x', phone: '123' }).valid, false);
});
