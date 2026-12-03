/**
 * Lapisan data Admin Dashboard.
 * - Mod Supabase: tulis terus ke pangkalan data (dilindungi RLS: hanya admin).
 * - Mod Pratonton (dev sahaja, tanpa Supabase): simpan dalam localStorage.
 */
import { supabase, supabaseConfigured } from '../../lib/supabase.js';
import { readPreview, writePreview, resetPreview } from '../../lib/preview.js';
import { postJSON } from '../../lib/api.js';
import { DEFAULT_SETTINGS } from '../../../shared/defaults.js';

const must = ({ data, error }) => {
  if (error) throw new Error(error.message);
  return data;
};

const PRODUCT_COLUMNS = [
  'id', 'kind', 'name', 'subtitle', 'price', 'levels', 'description', 'features', 'image_url', 'art',
  'theme', 'button_text', 'demo_url', 'demo_enabled', 'active', 'sort_order'
];
const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => k in obj).map((k) => [k, obj[k]]));

export const slugify = (s) =>
  String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50) || 'produk';

const supabaseApi = {
  mode: 'supabase',

  async listProducts() {
    const [products, links] = await Promise.all([
      supabase.from('products').select('*').order('sort_order').then(must),
      supabase.from('product_links').select('*').then(must)
    ]);
    return products.map((p) => ({ ...p, price: Number(p.price), game_url: links.find((l) => l.product_id === p.id)?.game_url || '' }));
  },
  async saveProduct(p) {
    const now = new Date().toISOString();
    must(await supabase.from('products').upsert({ ...pick(p, PRODUCT_COLUMNS), updated_at: now }));
    must(await supabase.from('product_links').upsert({ product_id: p.id, game_url: p.game_url || '', updated_at: now }));
  },
  async deleteProduct(id) {
    must(await supabase.from('products').delete().eq('id', id));
  },

  async getSettings() {
    const rows = must(await supabase.from('settings').select('key, value'));
    const out = structuredClone(DEFAULT_SETTINGS);
    for (const r of rows) out[r.key] = { ...(out[r.key] || {}), ...r.value };
    return out;
  },
  async saveSetting(key, value) {
    must(await supabase.from('settings').upsert({ key, value, updated_at: new Date().toISOString() }));
  },

  async listFaqs() {
    return must(await supabase.from('faqs').select('*').order('sort_order'));
  },
  async saveFaq(f) {
    must(await supabase.from('faqs').upsert(f));
  },
  async deleteFaq(id) {
    must(await supabase.from('faqs').delete().eq('id', id));
  },

  async listTestimonials() {
    return must(await supabase.from('testimonials').select('*').order('sort_order'));
  },
  async saveTestimonial(t) {
    must(await supabase.from('testimonials').upsert(t));
  },
  async deleteTestimonial(id) {
    must(await supabase.from('testimonials').delete().eq('id', id));
  },

  async listOrders() {
    return must(await supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(1000));
  },
  async orderAction(orderId, action, note) {
    const { data } = await supabase.auth.getSession();
    return postJSON('/api/admin/order-action', { orderId, action, note }, { token: data.session?.access_token });
  },

  async uploadImage(file) {
    if (!file.type.startsWith('image/')) throw new Error('Sila pilih fail gambar.');
    if (file.size > 3 * 1024 * 1024) throw new Error('Saiz gambar maksimum 3MB.');
    const ext = (file.name.split('.').pop() || 'png').toLowerCase().replace(/[^a-z0-9]/g, '');
    const path = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    must(await supabase.storage.from('media').upload(path, file, { cacheControl: '31536000', upsert: false }));
    return supabase.storage.from('media').getPublicUrl(path).data.publicUrl;
  }
};

const store = () => readPreview() || writePreview({});

const previewApi = {
  mode: 'preview',
  async listProducts() {
    const s = store();
    return s.products.map((p) => ({ ...p, game_url: s.links[p.id] || '' }));
  },
  async saveProduct(p) {
    const s = store();
    const { game_url, ...rest } = p;
    const exists = s.products.some((x) => x.id === p.id);
    writePreview({
      products: exists ? s.products.map((x) => (x.id === p.id ? { ...x, ...rest } : x)) : [...s.products, rest],
      links: { ...s.links, [p.id]: game_url || '' }
    });
  },
  async deleteProduct(id) {
    const s = store();
    writePreview({ products: s.products.filter((p) => p.id !== id) });
  },
  async getSettings() {
    return { ...structuredClone(DEFAULT_SETTINGS), ...store().settings };
  },
  async saveSetting(key, value) {
    writePreview({ settings: { ...store().settings, [key]: value } });
  },
  async listFaqs() {
    return store().faqs;
  },
  async saveFaq(f) {
    const s = store();
    const exists = s.faqs.some((x) => x.id === f.id);
    writePreview({ faqs: exists ? s.faqs.map((x) => (x.id === f.id ? f : x)) : [...s.faqs, f] });
  },
  async deleteFaq(id) {
    writePreview({ faqs: store().faqs.filter((f) => f.id !== id) });
  },
  async listTestimonials() {
    return store().testimonials;
  },
  async saveTestimonial(t) {
    const s = store();
    const exists = s.testimonials.some((x) => x.id === t.id);
    writePreview({ testimonials: exists ? s.testimonials.map((x) => (x.id === t.id ? t : x)) : [...s.testimonials, t] });
  },
  async deleteTestimonial(id) {
    writePreview({ testimonials: store().testimonials.filter((t) => t.id !== id) });
  },
  async listOrders() {
    return [];
  },
  async orderAction() {
    throw new Error('Tindakan pesanan memerlukan Supabase.');
  },
  async uploadImage() {
    throw new Error('Muat naik gambar memerlukan Supabase. Dalam mod pratonton, tampal URL gambar.');
  },
  reset: resetPreview
};

export const adminApi = supabaseConfigured ? supabaseApi : previewApi;
export const newId = () => (crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2)}`);
