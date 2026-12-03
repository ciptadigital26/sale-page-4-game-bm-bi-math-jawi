/**
 * POST /api/checkout
 * Rekod pesanan (status PENDING) sebelum pembeli membuat bayaran melalui WhatsApp.
 * Harga dikira semula di server daripada pangkalan data — jumlah dari pelayar tidak dipercayai.
 * Pesanan hanya menjadi PAID apabila admin mengesahkan bukti bayaran (Admin → Pesanan).
 */
import { allow, body, fail, ok, siteUrl } from './_lib/http.js';
import { db, loadCatalog } from './_lib/supabase.js';
import { newOrderRef, newAccessToken, statusUrlFor } from './_lib/orders.js';
import { buildOrderLines, validateCustomer, fromCents } from '../shared/pricing.js';

export default async function handler(req, res) {
  if (!allow(req, res, ['POST'])) return;
  const input = body(req);

  // Perangkap bot ringkas (medan tersembunyi mesti kosong)
  if (input.website) return fail(res, 400, 'Permintaan tidak sah.');

  const customer = validateCustomer(input);
  if (!customer.valid) return fail(res, 422, 'Sila semak maklumat borang.', { fields: customer.errors });
  if (!input.agree) return fail(res, 422, 'Sila bersetuju dengan Terma & Syarat dan Polisi Refund.');

  const sb = db();
  if (!sb) return fail(res, 503, 'Sistem pesanan belum diaktifkan.', { code: 'NOT_CONFIGURED' });

  try {
    const { products, combo } = await loadCatalog(sb);
    const built = buildOrderLines(input.cart, products, combo);
    if (!built.ok) return fail(res, 422, built.error);

    const order = {
      ref: newOrderRef(),
      access_token: newAccessToken(),
      customer_name: customer.value.name,
      email: customer.value.email,
      phone: customer.value.phone,
      items: built.lines,
      includes_combo: built.includesCombo,
      total: fromCents(built.totalCents),
      status: 'PENDING',
      gateway: 'whatsapp'
    };

    const { data: saved, error } = await sb.from('orders').insert(order).select('*').single();
    if (error) throw new Error(`Gagal menyimpan pesanan: ${error.message}`);

    return ok(res, {
      ref: saved.ref,
      token: saved.access_token,
      statusUrl: statusUrlFor(siteUrl(req), saved),
      items: saved.items.map((l) => ({ name: l.name, price: Number(l.price) })),
      total: Number(saved.total)
    });
  } catch (err) {
    console.error('[checkout]', err);
    return fail(res, 500, 'Ralat sistem. Sila cuba lagi atau hubungi kami melalui WhatsApp.');
  }
}
