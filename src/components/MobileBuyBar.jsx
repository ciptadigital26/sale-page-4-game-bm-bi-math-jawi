import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatRM } from '../../shared/pricing.js';

/** Bar pembelian melekit di bawah skrin telefon — muncul selepas melepasi hero. */
export default function MobileBuyBar() {
  const { combo, comboPricing } = useStore();
  const { buyNow } = useCart();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const footer = document.getElementById('hubungi-kami');
      const nearFooter = footer && footer.getBoundingClientRect().top < window.innerHeight;
      setShow(window.scrollY > 650 && !nearFooter);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!combo?.active) return null;
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-purple-100 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_30px_-12px_rgba(84,37,184,0.35)] backdrop-blur-xl transition-transform duration-300 md:hidden ${show ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="truncate text-[11px] font-extrabold uppercase text-brand-purple">Combo 4 + 1 FREE • {comboPricing.totalLevels} Level</div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold leading-none">{formatRM(comboPricing.price)}</span>
            <span className="text-xs font-bold text-rose-500 line-through">{formatRM(comboPricing.original)}</span>
          </div>
        </div>
        <button onClick={() => { buyNow('combo'); navigate('/checkout'); }} className="btn-primary shrink-0 px-5 py-3 text-sm">BELI COMBO</button>
      </div>
    </div>
  );
}
