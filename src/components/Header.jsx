import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShoppingCart, X, UserRound } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';
import { useCart } from '../context/CartContext.jsx';

export const NAV = [
  { label: 'Utama', to: '/#utama' },
  { label: 'Koleksi Game', to: '/#koleksi-game' },
  { label: 'Pakej Combo', to: '/#pakej-combo', badge: 'JIMAT' },
  { label: 'Cara Pembelian', to: '/#cara-pembelian' },
  { label: 'FAQ', to: '/#faq' },
  { label: 'Hubungi Kami', to: '/#hubungi-kami' }
];

export default function Header() {
  const { count, setDrawerOpen } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const CartButton = ({ className = '' }) => (
    <button onClick={() => setDrawerOpen(true)} aria-label={`Troli pembelian (${count} item)`} className={`relative rounded-xl p-2.5 transition-colors ${className}`}>
      <ShoppingCart className="h-5 w-5" />
      {count > 0 && (
        <span key={count} className="animate-pop absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-blue px-1 text-[11px] font-extrabold text-white shadow">
          {count}
        </span>
      )}
    </button>
  );

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-purple-100 bg-white/85 shadow-sm backdrop-blur-xl' : 'bg-transparent'}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link to="/#utama" aria-label="Cipta Digital — Laman Utama">
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Navigasi utama">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-brand-lavender hover:text-brand-purple">
              {n.label}
              {n.badge && <span className="rounded-full bg-brand-yellow px-1.5 py-0.5 text-[9px] font-extrabold text-brand-purple">{n.badge}</span>}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link to="/semak" className="btn-soft whitespace-nowrap px-3.5 py-2.5 text-xs">
            <UserRound className="h-4 w-4" /> Login / Semak Pembelian
          </Link>
          <CartButton className="bg-slate-100 text-brand-ink hover:bg-slate-200" />
          <Link to="/#pakej-combo" className="btn-primary whitespace-nowrap px-5 py-2.5 text-sm">BELI SEKARANG</Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <CartButton className="bg-brand-lavender text-brand-purple" />
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu" className="rounded-xl bg-slate-100 p-2.5 text-brand-ink">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Tablet: menu ikon di md tetapi nav tersembunyi < lg */}
        <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="hidden rounded-xl bg-slate-100 p-2.5 md:block xl:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="animate-pop border-t border-purple-100 bg-white px-4 pb-6 pt-3 shadow-xl xl:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className={`rounded-xl p-3 text-sm font-bold ${n.badge ? 'bg-amber-50 text-amber-900' : 'bg-slate-50 text-slate-700'}`}>
                {n.label} {n.badge && '⭐'}
              </Link>
            ))}
          </div>
          <div className="mt-3 grid gap-2">
            <Link to="/semak" className="btn-soft w-full py-3 text-sm"><UserRound className="h-4 w-4" /> Login / Semak Pembelian</Link>
            <Link to="/#pakej-combo" className="btn-primary w-full py-3.5 text-sm">BELI SEKARANG</Link>
          </div>
        </div>
      )}
    </header>
  );
}
