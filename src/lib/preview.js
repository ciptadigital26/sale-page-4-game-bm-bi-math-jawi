/**
 * MOD PRATONTON TEMPATAN — hanya semasa `npm run dev` tanpa Supabase.
 * Suntingan admin disimpan dalam localStorage pelayar ini sahaja supaya anda
 * boleh mencuba Admin Dashboard sebelum menyambungkan Supabase.
 */
import {
  DEFAULT_PRODUCTS, DEFAULT_PRODUCT_LINKS, DEFAULT_SETTINGS, DEFAULT_FAQS, DEFAULT_TESTIMONIALS
} from '../../shared/defaults.js';

const KEY = 'cd_preview_v3';
export const previewAllowed = import.meta.env.DEV || import.meta.env.VITE_ALLOW_PREVIEW === 'true';

const fresh = () => ({
  products: DEFAULT_PRODUCTS,
  links: DEFAULT_PRODUCT_LINKS,
  settings: DEFAULT_SETTINGS,
  faqs: DEFAULT_FAQS,
  testimonials: DEFAULT_TESTIMONIALS
});

export function readPreview() {
  if (!previewAllowed) return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...fresh(), ...JSON.parse(raw) } : null;
  } catch {
    return null;
  }
}

export function writePreview(patch) {
  const next = { ...(readPreview() || fresh()), ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storan penuh / disekat */
  }
  return next;
}

export function resetPreview() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* abaikan */
  }
}
