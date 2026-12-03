/**
 * Logik harga dikongsi antara frontend (paparan) dan server (/api/checkout).
 * Server SENTIASA mengira semula harga daripada pangkalan data — harga yang
 * dihantar oleh pelayar tidak pernah dipercayai.
 * Semua pengiraan dalam sen (integer) untuk mengelakkan ralat titik terapung.
 */

export const toCents = (rm) => Math.round(Number(rm || 0) * 100);
export const fromCents = (cents) => Math.round(cents) / 100;
export const formatRM = (rm) => `RM${Number(rm || 0).toFixed(2)}`;

export const COMBO_ITEM_ID = 'combo';

/** Kira harga Combo: harga asal (jumlah game termasuk), harga semasa & penjimatan. */
export function getComboPricing(combo, products) {
  const included = (combo?.includes || [])
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
  const originalCents = included.reduce((s, p) => s + toCents(p.price), 0);
  const priceCents = toCents(combo?.promoActive ? combo.promoPrice : combo?.normalPrice);
  const bonus = products.find((p) => p.id === combo?.bonusProductId) || null;
  const totalLevels = included.reduce((s, p) => s + Number(p.levels || 0), 0) + Number(bonus?.levels || 0);
  return {
    included,
    bonus,
    original: fromCents(originalCents),
    price: fromCents(priceCents),
    savings: fromCents(Math.max(0, originalCents - priceCents)),
    gameCount: included.length + (bonus ? 1 : 0),
    totalLevels,
    promoActive: Boolean(combo?.promoActive)
  };
}

/**
 * Bina baris pesanan daripada troli.
 * @param {{productIds: string[], combo: boolean}} cart
 * @returns {{ok: true, lines, totalCents, includesCombo} | {ok: false, error}}
 */
export function buildOrderLines(cart, products, combo) {
  const ids = Array.isArray(cart?.productIds) ? [...new Set(cart.productIds.map(String))] : [];
  const wantsCombo = Boolean(cart?.combo);
  const lines = [];

  if (wantsCombo) {
    if (!combo?.active) return { ok: false, error: 'Pakej Combo tidak tersedia pada masa ini.' };
    const pricing = getComboPricing(combo, products);
    if (pricing.included.length === 0) return { ok: false, error: 'Pakej Combo belum dikonfigurasi.' };
    lines.push({
      id: COMBO_ITEM_ID,
      kind: 'combo',
      name: combo.title || 'Pakej Combo 4 + 1',
      price: pricing.price,
      productIds: [...pricing.included.map((p) => p.id), ...(pricing.bonus ? [pricing.bonus.id] : [])]
    });
  }

  const comboIncludes = wantsCombo ? new Set(combo.includes || []) : new Set();
  for (const id of ids) {
    if (comboIncludes.has(id)) continue; // sudah termasuk dalam Combo
    const p = products.find((x) => x.id === id);
    if (!p || !p.active || p.kind !== 'game') {
      return { ok: false, error: 'Salah satu produk dalam troli tidak lagi tersedia. Sila muat semula halaman.' };
    }
    lines.push({ id: p.id, kind: 'product', name: `Game ${p.name}`, price: Number(p.price), productIds: [p.id] });
  }

  if (lines.length === 0) return { ok: false, error: 'Troli anda kosong.' };
  const totalCents = lines.reduce((s, l) => s + toCents(l.price), 0);
  if (totalCents <= 0) return { ok: false, error: 'Jumlah bayaran tidak sah.' };
  return { ok: true, lines, totalCents, includesCombo: wantsCombo };
}

/** Senarai ID produk yang layak diakses berdasarkan baris pesanan. */
export function entitledProductIds(lines) {
  return [...new Set((lines || []).flatMap((l) => l.productIds || [l.id]))];
}

/** Validasi borang checkout (digunakan di pelayar dan server). */
export function validateCustomer({ name, email, phone }) {
  const errors = {};
  const n = String(name || '').trim();
  const e = String(email || '').trim();
  const ph = normalizePhone(phone);
  if (n.length < 3) errors.name = 'Sila masukkan nama penuh (sekurang-kurangnya 3 aksara).';
  if (n.length > 80) errors.name = 'Nama terlalu panjang.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) errors.email = 'Sila masukkan alamat e-mel yang sah.';
  if (!/^01\d{8,9}$/.test(ph)) errors.phone = 'Sila masukkan nombor telefon Malaysia yang sah (cth: 0123456789).';
  return { valid: Object.keys(errors).length === 0, errors, value: { name: n, email: e.toLowerCase(), phone: ph } };
}

/** Normalkan nombor telefon Malaysia kepada format 01XXXXXXXX. */
export function normalizePhone(phone) {
  let d = String(phone || '').replace(/\D/g, '');
  if (d.startsWith('60')) d = d.slice(1);
  return d;
}
