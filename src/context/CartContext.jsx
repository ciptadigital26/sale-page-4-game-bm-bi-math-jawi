import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useStore } from './StoreContext.jsx';
import { useToast } from './ToastContext.jsx';
import { buildOrderLines, getComboPricing } from '../../shared/pricing.js';
import { track } from '../lib/analytics.js';

const CartContext = createContext(null);
const KEY = 'cd_cart_v1';
const EMPTY = { productIds: [], combo: false };

function readCart() {
  try {
    const c = JSON.parse(localStorage.getItem(KEY));
    if (c && Array.isArray(c.productIds)) return { productIds: c.productIds, combo: Boolean(c.combo) };
  } catch {
    /* abaikan */
  }
  return EMPTY;
}

export function CartProvider({ children }) {
  const { products, combo, loading } = useStore();
  const toast = useToast();
  const [cart, setCart] = useState(readCart);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch {
      /* abaikan */
    }
  }, [cart]);

  // Buang item yang tidak lagi tersedia (cth. admin nyahaktifkan produk)
  useEffect(() => {
    if (loading) return;
    setCart((c) => {
      const ids = c.productIds.filter((id) => products.some((p) => p.id === id && p.active && p.kind === 'game'));
      const keepCombo = c.combo && combo?.active;
      if (ids.length === c.productIds.length && keepCombo === c.combo) return c;
      return { productIds: ids, combo: Boolean(keepCombo) };
    });
  }, [products, combo, loading]);

  const summary = useMemo(() => {
    const built = buildOrderLines(cart, products, combo);
    if (!built.ok) return { lines: [], total: 0, count: 0 };
    return { lines: built.lines, total: built.totalCents / 100, count: built.lines.length };
  }, [cart, products, combo]);

  const addProduct = useCallback(
    (id, { silent = false } = {}) => {
      const p = products.find((x) => x.id === id);
      if (!p) return;
      if (cart.combo && combo?.includes?.includes(id)) {
        toast(`${p.name} sudah termasuk dalam Pakej Combo anda.`, 'info');
        return;
      }
      if (cart.productIds.includes(id)) {
        if (!silent) toast(`${p.name} sudah ada dalam troli.`, 'info');
        return;
      }
      setCart((c) => ({ ...c, productIds: [...c.productIds, id] }));
      track('add_to_cart', { currency: 'MYR', value: p.price, items: [{ item_id: p.id, item_name: p.name, price: p.price }] });
      if (!silent) setDrawerOpen(true); // troli yang terbuka sudah memberi maklum balas
    },
    [products, cart, combo, toast]
  );

  const addCombo = useCallback(
    ({ silent = false } = {}) => {
      const pricing = getComboPricing(combo, products);
      const replaced = cart.productIds.filter((id) => combo.includes.includes(id));
      setCart((c) => ({ combo: true, productIds: c.productIds.filter((id) => !combo.includes.includes(id)) }));
      track('add_to_cart', { currency: 'MYR', value: pricing.price, items: [{ item_id: 'combo', item_name: combo.title, price: pricing.price }] });
      if (!silent) {
        if (replaced.length) toast('Game individu dalam troli telah digantikan oleh Pakej Combo.', 'info');
        setDrawerOpen(true);
      }
    },
    [combo, products, cart, toast]
  );

  const remove = useCallback((id) => {
    setCart((c) => (id === 'combo' ? { ...c, combo: false } : { ...c, productIds: c.productIds.filter((x) => x !== id) }));
  }, []);

  const clear = useCallback(() => setCart(EMPTY), []);

  /** Beli terus: hanya item ini dalam troli. */
  const buyNow = useCallback((target) => {
    setCart(target === 'combo' ? { productIds: [], combo: true } : { productIds: [target], combo: false });
  }, []);

  const value = useMemo(
    () => ({ cart, ...summary, addProduct, addCombo, remove, clear, buyNow, drawerOpen, setDrawerOpen }),
    [cart, summary, addProduct, addCombo, remove, clear, buyNow, drawerOpen]
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
