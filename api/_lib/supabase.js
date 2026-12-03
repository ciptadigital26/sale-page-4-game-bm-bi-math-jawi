import { createClient } from '@supabase/supabase-js';

let client = null;

/** Klien Supabase dengan service role (server sahaja). null jika belum dikonfigurasi. */
export function db() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  if (!client) client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}

/** Muat katalog semasa (produk + tetapan Combo) daripada pangkalan data. */
export async function loadCatalog(sb) {
  const [{ data: products, error: e1 }, { data: comboRow, error: e2 }] = await Promise.all([
    sb.from('products').select('*'),
    sb.from('settings').select('value').eq('key', 'combo').maybeSingle()
  ]);
  if (e1 || e2) throw new Error(`Gagal memuat katalog: ${(e1 || e2).message}`);
  return {
    products: (products || []).map((p) => ({ ...p, price: Number(p.price) })),
    combo: comboRow?.value || null
  };
}

/** Sahkan token Supabase pengguna & pastikan dia admin. */
export async function requireAdmin(req, sb) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return null;
  const { data, error } = await sb.auth.getUser(token);
  if (error || !data?.user) return null;
  const { data: row } = await sb.from('admins').select('user_id').eq('user_id', data.user.id).maybeSingle();
  return row ? data.user : null;
}
