import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, RotateCcw, ShoppingCart, Star } from 'lucide-react';
import Modal from './Modal.jsx';
import { DEMO_LEVELS } from '../data/demoQuestions.js';
import { useStore } from '../context/StoreContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { track } from '../lib/analytics.js';
import { formatRM } from '../../shared/pricing.js';

export default function DemoModal({ productId, onClose }) {
  const { products } = useStore();
  const { buyNow } = useCart();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === productId);
  const level = DEMO_LEVELS[productId];

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [wrong, setWrong] = useState([]);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [shake, setShake] = useState(0);

  const reset = () => {
    setIdx(0);
    setPicked(null);
    setWrong([]);
    setScore(0);
    setDone(false);
  };

  useEffect(() => {
    if (productId) {
      reset();
      track('view_item', { item_id: productId, demo: true });
    }
  }, [productId]);

  if (!productId || !level || !product) return null;

  const q = level.questions[idx];
  const total = level.questions.length;
  const stars = score === total ? 3 : score >= total - 2 ? 2 : 1;

  const answer = (i) => {
    if (picked === q.answer) return; // sudah betul, sedang beralih
    setPicked(i);
    if (i === q.answer) {
      if (wrong.length === 0) setScore((s) => s + 1);
      setTimeout(() => {
        if (idx + 1 >= total) setDone(true);
        else {
          setIdx(idx + 1);
          setPicked(null);
          setWrong([]);
        }
      }, 750);
    } else {
      setWrong((w) => [...w, i]);
      setShake((s) => s + 1);
    }
  };

  const goPackages = () => {
    onClose();
    navigate('/#pakej-combo');
  };

  const buyThis = () => {
    buyNow(product.id);
    onClose();
    navigate('/checkout');
  };

  return (
    <Modal open onClose={onClose} title={`Demo Level 1 • ${product.name}`} icon={<Play className="h-5 w-5 fill-brand-yellow text-brand-yellow" />}>
      {!done ? (
        <div className="p-5 sm:p-7">
          {/* HUD permainan */}
          <div className="mb-5 flex items-center justify-between gap-3">
            <span className="chip bg-brand-lavender text-brand-purple">Soalan {idx + 1}/{total}</span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-gradient-to-r from-brand-purple to-brand-blue transition-all duration-500" style={{ width: `${(idx / total) * 100}%` }} />
            </div>
            <span className="chip bg-amber-100 text-amber-800">🪙 {score * 10}</span>
          </div>

          <h3 className="mb-4 text-center font-display text-xl font-extrabold leading-snug">{q.prompt}</h3>
          <div
            key={`${idx}-${shake}`}
            className={`mx-auto mb-6 flex min-h-[7rem] max-w-xs items-center justify-center rounded-3xl border-2 border-purple-200 bg-brand-lavender px-4 py-5 text-center font-display text-5xl font-extrabold text-brand-purple shadow-inner ${shake && wrong.length ? 'animate-wiggle' : ''}`}
            dir={level.rtlVisual && /[؀-ۿ]/.test(q.visual) ? 'rtl' : 'ltr'}
          >
            {q.visual}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {q.options.map((opt, i) => {
              const isWrong = wrong.includes(i);
              const isRight = picked === i && i === q.answer;
              return (
                <button
                  key={i}
                  onClick={() => answer(i)}
                  disabled={isWrong}
                  className={`min-h-[56px] rounded-2xl border-2 px-3 py-3 text-lg font-extrabold transition-all ${
                    isRight
                      ? 'scale-[1.03] border-emerald-600 bg-emerald-500 text-white'
                      : isWrong
                        ? 'border-rose-300 bg-rose-50 text-rose-400 line-through'
                        : 'border-slate-200 bg-white hover:-translate-y-0.5 hover:border-brand-purple hover:bg-brand-lavender'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          <p className="mt-4 h-5 text-center text-sm font-bold">
            {picked === q.answer ? <span className="text-emerald-600">Hebat! Jawapan betul 🎉</span> : wrong.length > 0 ? <span className="text-rose-600">Cuba lagi! Anda boleh lakukannya 💪</span> : null}
          </p>
        </div>
      ) : (
        <div className="p-6 text-center sm:p-8">
          <div className="mb-3 flex justify-center gap-1">
            {[1, 2, 3].map((s) => (
              <Star key={s} className={`h-10 w-10 ${s <= stars ? 'animate-pop fill-brand-yellow text-amber-500' : 'text-slate-200'}`} style={{ animationDelay: `${s * 150}ms` }} />
            ))}
          </div>
          <span className="chip mb-3 bg-amber-100 text-amber-800">LEVEL 1 SELESAI • {score}/{total} betul • 🪙 {score * 10}</span>
          <h3 className="mb-2 font-display text-2xl font-extrabold leading-tight">Seronok bermain? Teruskan pengembaraan dengan {product.levels} level penuh!</h3>
          <p className="mb-6 text-sm text-slate-600">Dapatkan game {product.name} ({formatRM(product.price)}) atau semua game dalam Pakej Combo 4 + 1.</p>
          <div className="grid gap-3">
            <button onClick={goPackages} className="btn-primary py-4 text-sm">LIHAT PAKEJ PEMBELIAN</button>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={buyThis} className="btn-soft py-3 text-sm"><ShoppingCart className="h-4 w-4" /> Beli Game Ini</button>
              <button onClick={reset} className="btn border-2 border-slate-200 py-3 text-sm text-slate-600 hover:bg-slate-50"><RotateCcw className="h-4 w-4" /> Main Semula</button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

/** Adakah produk mempunyai demo (pautan admin atau demo terbina dalam)? */
export function demoInfo(product) {
  if (!product || product.demo_enabled === false) return { available: false };
  if (product.demo_url) return { available: true, external: true, url: product.demo_url };
  if (DEMO_LEVELS[product.id]) return { available: true, external: false };
  return { available: false };
}
