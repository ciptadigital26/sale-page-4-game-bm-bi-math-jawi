import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase, supabaseConfigured } from '../lib/supabase.js';
import { readPreview } from '../lib/preview.js';
import { getComboPricing } from '../../shared/pricing.js';
import { paymentWhatsapp } from '../lib/contact.js';
import {
  DEFAULT_PRODUCTS, DEFAULT_SETTINGS, DEFAULT_FAQS, DEFAULT_TESTIMONIALS
} from '../../shared/defaults.js';

const StoreContext = createContext(null);

/** Gabungkan tetapan pangkalan data dengan nilai lalai supaya medan baharu sentiasa ada. */
function mergeSettings(rows) {
  const out = structuredClone(DEFAULT_SETTINGS);
  for (const { key, value } of rows || []) {
    if (value && typeof value === 'object' && !Array.isArray(value)) out[key] = { ...(out[key] || {}), ...value };
    else out[key] = value;
  }
  return out;
}

const fromDefaults = (source) => ({
  products: DEFAULT_PRODUCTS,
  settings: structuredClone(DEFAULT_SETTINGS),
  faqs: DEFAULT_FAQS,
  testimonials: DEFAULT_TESTIMONIALS,
  source
});

async function loadFromSupabase() {
  const [p, s, f, t] = await Promise.all([
    supabase.from('products').select('*').order('sort_order'),
    supabase.from('settings').select('key, value'),
    supabase.from('faqs').select('*').eq('active', true).order('sort_order'),
    supabase.from('testimonials').select('*').eq('active', true).eq('consent', true).order('sort_order')
  ]);
  const err = p.error || s.error || f.error || t.error;
  if (err) throw err;
  return {
    products: (p.data || []).map((x) => ({ ...x, price: Number(x.price) })),
    settings: mergeSettings(s.data),
    faqs: f.data || [],
    testimonials: t.data || [],
    source: 'supabase'
  };
}

export function StoreProvider({ children }) {
  const [data, setData] = useState(() => ({ ...fromDefaults('defaults'), loading: supabaseConfigured }));
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    if (supabaseConfigured) {
      try {
        const d = await loadFromSupabase();
        setData({ ...d, loading: false });
        setError(null);
      } catch (e) {
        console.error('Gagal memuat data Supabase:', e);
        setError('Gagal memuat data terkini. Memaparkan data asas.');
        setData({ ...fromDefaults('defaults'), loading: false });
      }
      return;
    }
    const preview = readPreview();
    if (preview) {
      setData({
        products: preview.products,
        settings: mergeSettings(Object.entries(preview.settings).map(([key, value]) => ({ key, value }))),
        faqs: preview.faqs.filter((f) => f.active !== false),
        testimonials: preview.testimonials.filter((t) => t.active !== false && t.consent),
        source: 'preview',
        loading: false
      });
    } else {
      setData({ ...fromDefaults('defaults'), loading: false });
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const value = useMemo(() => {
    const games = data.products.filter((p) => p.kind === 'game' && p.active);
    const combo = data.settings.combo;
    const comboPricing = getComboPricing(combo, data.products);
    return { ...data, games, combo, comboPricing, contact: { ...data.settings.contact, whatsapp: paymentWhatsapp(data.settings.contact) }, error, reload };
  }, [data, error, reload]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
