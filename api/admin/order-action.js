/**
 * POST /api/admin/order-action   (Authorization: Bearer <token sesi admin Supabase>)
 * Body: { orderId, action: 'mark_paid' | 'cancel' | 'resend', note? }
 *  - mark_paid : selepas admin menyemak bukti bayaran WhatsApp → PAID + hantar akses
 *  - cancel    : batalkan pesanan PENDING
 *  - resend    : hantar semula e-mel akses (pesanan PAID sahaja)
 */
import { allow, body, fail, ok, siteUrl } from '../_lib/http.js';
import { db, requireAdmin } from '../_lib/supabase.js';
import { cancelOrder, deliver, markPaid, statusUrlFor } from '../_lib/orders.js';

export default async function handler(req, res) {
  if (!allow(req, res, ['POST'])) return;
  const sb = db();
  if (!sb) return fail(res, 503, 'Server belum dikonfigurasi (SUPABASE_SERVICE_ROLE_KEY).');

  const admin = await requireAdmin(req, sb);
  if (!admin) return fail(res, 401, 'Akses admin diperlukan.');

  const { orderId, action, note } = body(req);
  const { data: order } = await sb.from('orders').select('*').eq('id', orderId).maybeSingle();
  if (!order) return fail(res, 404, 'Pesanan tidak ditemui.');
  const statusUrl = statusUrlFor(siteUrl(req), order);

  try {
    if (action === 'mark_paid') {
      const { order: updated, changed } = await markPaid(sb, order, statusUrl, { note: String(note || '').slice(0, 300) });
      if (!changed) return fail(res, 409, `Pesanan sudah berstatus ${updated.status}.`);
      const emailMsg =
        updated.delivery_status === 'SENT'
          ? 'E-mel akses telah dihantar.'
          : 'E-mel belum dihantar — kongsi pautan status kepada pembeli melalui WhatsApp.';
      return ok(res, { status: updated.status, statusUrl, message: `Pesanan ditandakan DIBAYAR. ${emailMsg}` });
    }
    if (action === 'cancel') {
      const { changed } = await cancelOrder(sb, order);
      return changed ? ok(res, { message: 'Pesanan dibatalkan.' }) : fail(res, 409, `Pesanan sudah berstatus ${order.status}.`);
    }
    if (action === 'resend') {
      if (order.status !== 'PAID') return fail(res, 422, 'Hanya pesanan yang telah dibayar boleh dihantar akses.');
      const result = await deliver(sb, order, statusUrl);
      return result.sent
        ? ok(res, { message: 'E-mel akses telah dihantar semula.' })
        : fail(res, 502, `E-mel tidak dihantar: ${result.reason}`);
    }
    return fail(res, 400, 'Tindakan tidak dikenali.');
  } catch (err) {
    console.error('[admin/order-action]', err);
    return fail(res, 500, 'Ralat sistem.');
  }
}
