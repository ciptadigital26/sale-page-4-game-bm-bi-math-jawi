import crypto from 'node:crypto';
import { entitledProductIds } from '../../shared/pricing.js';
import { sendAccessEmail } from './email.js';

export function newOrderRef() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const rand = Array.from(crypto.randomBytes(5), (b) => alphabet[b % alphabet.length]).join('');
  return `CD-${ymd}-${rand}`;
}

export const newAccessToken = () => crypto.randomBytes(24).toString('base64url');

/** Perbandingan rentetan masa-tetap (elak serangan timing pada token). */
export function safeEqual(a, b) {
  const x = Buffer.from(String(a || ''));
  const y = Buffer.from(String(b || ''));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/** Senarai pautan akses yang layak bagi pesanan (hanya produk yang dibeli + bonus Combo). */
export async function accessLinks(sb, order) {
  const ids = entitledProductIds(order.items);
  if (ids.length === 0) return [];
  const [{ data: products }, { data: links }] = await Promise.all([
    sb.from('products').select('id, name, kind, levels').in('id', ids),
    sb.from('product_links').select('product_id, game_url').in('product_id', ids)
  ]);
  return ids
    .map((id) => {
      const p = (products || []).find((x) => x.id === id);
      if (!p) return null;
      const url = (links || []).find((l) => l.product_id === id)?.game_url || '';
      return { id, name: `${p.name} (${p.levels} Level)`, url, bonus: p.kind === 'bonus' };
    })
    .filter(Boolean);
}

/** Hantar e-mel akses & rekod status penghantaran. */
export async function deliver(sb, order, statusUrl) {
  const [links, { data: contactRow }] = await Promise.all([
    accessLinks(sb, order),
    sb.from('settings').select('value').eq('key', 'contact').maybeSingle()
  ]);
  const result = await sendAccessEmail({ order, links, statusUrl, contact: contactRow?.value });
  const update = result.sent
    ? { delivery_status: 'SENT', delivered_at: new Date().toISOString(), delivery_error: null }
    : {
        delivery_status: result.reason === 'EMAIL_NOT_CONFIGURED' ? 'EMAIL_NOT_CONFIGURED' : 'FAILED',
        delivery_error: result.reason
      };
  await sb.from('orders').update({ ...update, updated_at: new Date().toISOString() }).eq('id', order.id);
  return result;
}

/**
 * Admin menandakan pesanan PENDING sebagai DIBAYAR selepas menyemak bukti
 * bayaran yang diterima melalui WhatsApp. Kemas kini bersyarat (status mesti
 * masih PENDING) memastikan akses hanya dihantar SEKALI walaupun butang
 * ditekan berulang kali.
 */
export async function markPaid(sb, order, statusUrl, { note } = {}) {
  if (order.status !== 'PENDING') return { order, changed: false };
  const now = new Date().toISOString();
  const { data: updated, error } = await sb
    .from('orders')
    .update({ status: 'PAID', paid_at: now, payment_note: note || null, updated_at: now })
    .eq('id', order.id)
    .eq('status', 'PENDING')
    .select('*');
  if (error) throw new Error(`Gagal kemas kini pesanan: ${error.message}`);
  if (updated && updated.length === 1) {
    await deliver(sb, updated[0], statusUrl);
    const { data: fresh } = await sb.from('orders').select('*').eq('id', order.id).single();
    return { order: fresh || updated[0], changed: true };
  }
  const { data: fresh } = await sb.from('orders').select('*').eq('id', order.id).single();
  return { order: fresh || order, changed: false };
}

/** Batalkan pesanan yang belum dibayar. */
export async function cancelOrder(sb, order) {
  if (order.status !== 'PENDING') return { order, changed: false };
  const { data: updated } = await sb
    .from('orders')
    .update({ status: 'CANCELLED', updated_at: new Date().toISOString() })
    .eq('id', order.id)
    .eq('status', 'PENDING')
    .select('*');
  return { order: updated?.[0] || order, changed: Boolean(updated?.length) };
}

export const statusUrlFor = (base, order) =>
  `${base}/pesanan?ref=${encodeURIComponent(order.ref)}&t=${encodeURIComponent(order.access_token)}`;

/** Bentuk respons awam (tanpa data dalaman). */
export async function publicOrder(sb, order) {
  const out = {
    ref: order.ref,
    status: order.status,
    customerName: order.customer_name,
    email: order.email,
    items: (order.items || []).map((i) => ({ name: i.name, price: Number(i.price) })),
    total: Number(order.total),
    includesCombo: order.includes_combo,
    createdAt: order.created_at,
    paidAt: order.paid_at,
    deliveryStatus: order.delivery_status
  };
  if (order.status === 'PAID') out.access = await accessLinks(sb, order);
  return out;
}
