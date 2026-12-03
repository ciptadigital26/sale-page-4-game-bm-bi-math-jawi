import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Gift, Star, ShieldCheck, Plus, MessageCircle } from 'lucide-react';
import { MiniArt } from '../components/ProductArt.jsx';
import Reveal from '../components/Reveal.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatRM } from '../../shared/pricing.js';
import { whatsappLink } from '../lib/contact.js';
import { track } from '../lib/analytics.js';

/** Kotak game 3D kecil untuk mockup Combo. */
function GameBox({ product, bonus = false, delay = 0 }) {
  return (
    <Reveal delay={delay} className="relative">
      {bonus && (
        <span className="absolute -right-2 -top-3 z-20 rotate-6 rounded-full border-2 border-white bg-rose-500 px-2 py-0.5 text-[9px] font-extrabold text-white shadow-lg sm:px-2.5 sm:py-1 sm:text-[10px]">PERCUMA!</span>
      )}
      <div className={`game-box relative rounded-2xl p-1.5 shadow-2xl ${bonus ? 'bg-brand-yellow' : 'bg-white/90'}`}>
        <MiniArt art={product.art} imageUrl={product.image_url} name={product.name} />
        <div className="px-0.5 pb-0.5 pt-1.5 text-center text-brand-ink sm:pt-2">
          <div className="truncate font-display text-xs font-extrabold leading-tight sm:text-sm">{product.name}</div>
          <div className={`text-[11px] font-extrabold ${bonus ? 'text-rose-600' : 'text-brand-purple'}`}>{product.levels} Level</div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Combo() {
  const { combo, comboPricing: cp, contact } = useStore();
  const { buyNow, addCombo } = useCart();
  const navigate = useNavigate();
  if (!combo?.active || cp.included.length === 0) return null;

  const buy = () => {
    buyNow('combo');
    navigate('/checkout');
  };

  const waText = `Salam Cipta Digital 👋\nSaya berminat dengan *${combo.title}* (${cp.gameCount} game • ${cp.totalLevels} level) pada harga *${formatRM(cp.price)}*.\nMohon maklumkan cara pembayaran. Terima kasih!`;

  return (
    <section id="pakej-combo" className="animate-gradient relative overflow-hidden bg-gradient-to-br from-[#3F1A91] via-brand-purple to-brand-blue py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-brand-yellow/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-[#1B1338]/40 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.09)_1px,transparent_0)] [background-size:26px_26px]" />

      <div className="container-x relative">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-brand-ink shadow-lg sm:text-sm">
            <Star className="h-4 w-4 fill-brand-ink" /> {combo.label}
          </div>
          <h2 className="mb-4 font-display text-4xl font-extrabold leading-[1.02] tracking-tight drop-shadow sm:text-6xl lg:text-7xl">
            {combo.title}
          </h2>
          <p className="text-base font-medium text-purple-100 sm:text-xl">{combo.subtitle}</p>
        </Reveal>

        {/* Mockup 5 game */}
        <div className="mx-auto mb-10 flex max-w-5xl flex-wrap justify-center gap-x-4 gap-y-6 sm:gap-x-6 lg:mb-12">
          {[...cp.included, ...(cp.bonus ? [cp.bonus] : [])].map((p, i) => (
            <div key={p.id} className="w-[calc(33.333%-0.75rem)] max-w-[180px] sm:w-[calc(33.333%-1rem)] lg:w-[calc(20%-1.2rem)]">
              <GameBox product={p} bonus={p.id === cp.bonus?.id} delay={i * 80} />
            </div>
          ))}
        </div>

        <div className="glass grid gap-8 rounded-5xl p-5 shadow-2xl sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
          {/* Hadiah percuma */}
          <Reveal className="order-2 lg:order-none lg:col-span-7">
            {cp.bonus && (
              <div className="relative rounded-4xl border-2 border-white bg-gradient-to-br from-amber-300 via-brand-yellow to-amber-200 p-5 text-brand-ink shadow-xl sm:p-7">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="chip bg-brand-purple text-white"><Gift className="h-3.5 w-3.5 text-brand-yellow" /> {combo.bonusBadge}</span>
                  <span className="chip bg-white/80">+{cp.bonus.levels} Level Percuma</span>
                </div>
                <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-amber-800">Hadiah Percuma</div>
                <h3 className="mb-2 font-display text-3xl font-extrabold leading-none sm:text-4xl">GAME {cp.bonus.name.toUpperCase()}</h3>
                <p className="mb-5 text-sm font-semibold text-slate-800">{combo.bonusDescription}</p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {combo.animals.map((a, i) => (
                    <div key={`${a.name}-${i}`} className="rounded-2xl border border-black/5 bg-white/80 p-2 text-center shadow-sm transition-transform hover:-translate-y-1 hover:rotate-3">
                      <div className={`text-3xl sm:text-4xl ${i % 2 ? 'animate-float' : 'animate-float-rev'}`} style={{ animationDelay: `${i * 0.3}s` }}>{a.emoji}</div>
                      <div className="text-[11px] font-extrabold">{a.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Reveal>

          {/* Kad harga */}
          <Reveal delay={120} className="order-1 lg:order-none lg:col-span-5">
            <div className="rounded-4xl border-4 border-brand-yellow bg-white p-6 text-brand-ink shadow-2xl sm:p-8">
              <div className="border-b border-slate-100 pb-5 text-center">
                <span className="chip bg-purple-100 text-brand-purple">{cp.gameCount} GAME • {cp.totalLevels} LEVEL KESELURUHAN</span>
                <div className="mt-3 text-sm font-semibold text-slate-500">
                  Harga asal {cp.included.length} game: <span className="font-bold text-rose-500 line-through">{formatRM(cp.original)}</span>
                </div>
                {cp.promoActive && (
                  <div className="mt-2 inline-block rounded-lg bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-700">🔥 {combo.promoLabel}</div>
                )}
                <div className="mt-2 flex items-start justify-center gap-1">
                  <span className="mt-3 text-xl font-extrabold text-slate-500">RM</span>
                  <span className="font-display text-7xl font-extrabold leading-none tracking-tight text-brand-purple">{cp.price.toFixed(2)}</span>
                </div>
                {cp.savings > 0 && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-extrabold text-emerald-800">
                    JIMAT {formatRM(cp.savings)} + {cp.bonus ? `${cp.bonus.name} PERCUMA` : ''}
                  </div>
                )}
              </div>
              <ul className="my-6 space-y-3 text-sm font-semibold text-slate-700">
                {[
                  `${cp.included.map((p) => p.name).join(', ')}`,
                  cp.bonus && `Percuma Game ${cp.bonus.name} (${cp.bonus.levels} Level)`,
                  'Boleh dimainkan di Telefon, iPad & Komputer',
                  'Akses selepas pembayaran disahkan'
                ]
                  .filter(Boolean)
                  .map((t) => (
                    <li key={t} className="flex items-start gap-2.5"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" /> {t}</li>
                  ))}
              </ul>
              <button onClick={buy} className="btn-primary shine w-full py-5 text-base sm:text-lg">
                YA! SAYA MAHU COMBO 4 + 1 <ArrowRight className="h-5 w-5" />
              </button>
              <a
                href={whatsappLink(contact.whatsapp, waText)}
                target="_blank"
                rel="noreferrer"
                onClick={() => track('contact', { method: 'whatsapp', place: 'combo' })}
                className="btn mt-3 w-full bg-[#25D366] py-4 text-sm text-white shadow-lg shadow-emerald-500/25 hover:brightness-95 sm:text-base"
              >
                <MessageCircle className="h-5 w-5" /> BAYAR TERUS VIA WHATSAPP
              </a>
              <button onClick={() => addCombo()} className="mt-2 flex w-full items-center justify-center gap-1 py-2 text-xs font-bold text-brand-purple hover:underline">
                <Plus className="h-3.5 w-3.5" /> Tambah ke troli sahaja
              </button>
              <p className="mt-1 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Bayaran disahkan terus oleh pasukan Cipta Digital
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
