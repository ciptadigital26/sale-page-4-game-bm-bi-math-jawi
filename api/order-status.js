/**
 * POST /api/order-status
 * Body: { ref, token }  — dari halaman status selepas bayaran
 *   atau { ref, email } — dari halaman "Semak Pembelian"
 * Status ditetapkan oleh admin selepas bukti bayaran WhatsApp disemak.
 */
import { allow, body, fail, ok } from './_lib/http.js';
import { db } from './_lib/supabase.js';
import { publicOrder, safeEqual } from './_lib/orders.js';

export default async function handler(req, res) {
  if (!allow(req, res, ['POST'])) return;
  const sb = db();
  if (!sb) return fail(res, 503, 'Sistem pesanan belum diaktifkan.', { code: 'NOT_CONFIGURED' });

  const { ref, token, email } = body(req);
  const cleanRef = String(ref || '').trim().toUpperCase();
  if (!cleanRef || (!token && !email)) return fail(res, 400, 'Sila masukkan No. Rujukan dan e-mel.');

  try {
    const { data: order } = await sb.from('orders').select('*').eq('ref', cleanRef).maybeSingle();
    const authorised =
      order &&
      (token
        ? safeEqual(order.access_token, token)
        : safeEqual(order.email, String(email).trim().toLowerCase()));
    // Mesej sama untuk "tiada" dan "tidak padan" supaya data pelanggan tidak boleh diteka
    if (!authorised) return fail(res, 404, 'Rekod tidak ditemui. Pastikan No. Rujukan dan e-mel tepat.');

    return ok(res, { order: await publicOrder(sb, order) });
  } catch (err) {
    console.error('[order-status]', err);
    return fail(res, 500, 'Ralat sistem. Sila cuba lagi.');
  }
}
