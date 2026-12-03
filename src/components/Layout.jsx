import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import CartDrawer from './CartDrawer.jsx';
import WhatsAppFloat from './WhatsAppFloat.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { trackPage } from '../lib/analytics.js';

/** Skrol ke #seksyen apabila hash berubah (juga dari halaman lain). */
function useHashScroll() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    trackPage(pathname + hash);
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    let tries = 0;
    const go = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else if (tries++ < 20) setTimeout(go, 50);
    };
    go();
  }, [pathname, hash, key]);
}

export default function Layout() {
  useHashScroll();
  const { source } = useStore();
  return (
    <>
      <a href="#kandungan" onClick={(e) => { e.preventDefault(); document.getElementById('kandungan')?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:font-bold">Langkau ke kandungan</a>
      {source === 'preview' && (
        <div className="bg-amber-400 px-4 py-1.5 text-center text-xs font-bold text-amber-950">
          MOD PRATONTON TEMPATAN — perubahan admin hanya disimpan dalam pelayar ini. Sambungkan Supabase untuk laman sebenar.
        </div>
      )}
      <Header />
      <main id="kandungan" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <CartDrawer />
    </>
  );
}
