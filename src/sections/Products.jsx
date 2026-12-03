import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Play, ShoppingCart, Plus, ExternalLink } from 'lucide-react';
import ProductArt from '../components/ProductArt.jsx';
import Reveal from '../components/Reveal.jsx';
import { demoInfo } from '../components/DemoModal.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { theme } from '../lib/themes.js';
import { formatRM } from '../../shared/pricing.js';

function ProductCard({ product, onDemo, delay }) {
  const { buyNow, addProduct } = useCart();
  const navigate = useNavigate();
  const t = theme(product.theme);
  const demo = demoInfo(product);

  return (
    <Reveal delay={delay} className={`group flex flex-col overflow-hidden rounded-4xl border-2 border-slate-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${t.ring}`}>
      <div className="p-3 pb-0">
        <ProductArt art={product.art} imageUrl={product.image_url} name={product.name} className="h-56" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className={`chip ${t.soft}`}>🎮 {product.levels} Level</span>
          <span className="text-[11px] font-bold text-slate-400">Darjah 1, 2 & 3</span>
        </div>
        <h3 className="font-display text-2xl font-extrabold leading-tight">{product.name}</h3>
        <p className={`mb-3 text-xs font-bold ${t.accent}`}>{product.subtitle}</p>
        <p className="mb-4 text-sm leading-relaxed text-slate-600">{product.description}</p>
        <ul className="mb-5 flex-1 space-y-2">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm font-semibold text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {f}
            </li>
          ))}
        </ul>

        <div className="border-t border-slate-100 pt-4">
          <div className="mb-4 flex items-baseline justify-between">
            <span className="text-xs font-bold uppercase text-slate-400">Harga</span>
            <span className="font-display text-3xl font-extrabold text-brand-ink">{formatRM(product.price)}</span>
          </div>
          <button
            onClick={() => { buyNow(product.id); navigate('/checkout'); }}
            className={`btn mb-2.5 w-full bg-gradient-to-r ${t.gradient} py-3.5 text-sm text-white shadow-md hover:-translate-y-0.5 hover:shadow-lg`}
          >
            <ShoppingCart className="h-4 w-4" /> {product.button_text || `BELI GAME ${product.name.toUpperCase()}`}
          </button>
          <div className={`grid gap-2 ${demo.available ? 'grid-cols-2' : 'grid-cols-1'}`}>
            <button onClick={() => addProduct(product.id)} className="btn bg-slate-100 py-2.5 text-xs text-slate-700 hover:bg-slate-200">
              <Plus className="h-4 w-4" /> Troli
            </button>
            {demo.available &&
              (demo.external ? (
                <a href={demo.url} target="_blank" rel="noreferrer" className="btn-soft py-2.5 text-xs">
                  <ExternalLink className="h-3.5 w-3.5" /> DEMO
                </a>
              ) : (
                <button onClick={() => onDemo(product.id)} className="btn-soft py-2.5 text-xs">
                  <Play className="h-3.5 w-3.5 fill-brand-purple" /> DEMO
                </button>
              ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Products({ onDemo }) {
  const { games } = useStore();
  const n = games.length;

  return (
    <section id="koleksi-game" className="bg-white py-20 lg:py-24">
      <div className="container-x">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          <span className="eyebrow">Koleksi Rasmi Cipta Digital</span>
          <h2 className="section-title mb-4">
            {n} GAME PENDIDIKAN, <span className="text-gradient">{n} PENGALAMAN MENARIK!</span>
          </h2>
          <p className="text-base text-slate-600 sm:text-lg">
            Pilih subjek kegemaran anak anda — atau dapatkan semuanya sekali gus dalam Pakej Combo untuk penjimatan terbaik.
          </p>
        </Reveal>
        <div className={`grid gap-6 sm:grid-cols-2 ${n >= 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {games.map((p, i) => (
            <ProductCard key={p.id} product={p} onDemo={onDemo} delay={i * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
