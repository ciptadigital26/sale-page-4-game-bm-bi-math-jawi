import { Link } from 'react-router-dom';
import { ArrowRight, Play, Sparkles, Trophy, Layers, Smartphone, Tablet, Monitor } from 'lucide-react';
import ProductArt from '../components/ProductArt.jsx';
import { useStore } from '../context/StoreContext.jsx';

function Floating({ className, children, delay = 0, rev = false }) {
  return (
    <div className={`absolute z-20 ${rev ? 'animate-float-rev' : 'animate-float'} ${className}`} style={{ animationDelay: `${delay}s` }} aria-hidden="true">
      {children}
    </div>
  );
}

/** Mockup tiga peranti (komputer, tablet, telefon) yang memaparkan game sebenar. */
function DeviceShowcase() {
  const { products } = useStore();
  const byArt = (a) => products.find((p) => p.art === a) || {};
  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[560px] sm:h-[440px]">
      {/* Cahaya latar */}
      <div className="absolute inset-6 rounded-full bg-gradient-to-br from-brand-purple/30 via-brand-blue/25 to-brand-yellow/30 blur-3xl" />

      {/* Komputer riba */}
      <div className="absolute left-1/2 top-6 w-[86%] -translate-x-1/2 sm:top-4">
        <div className="rounded-t-2xl border-[6px] border-b-0 border-brand-ink bg-brand-ink p-1 shadow-card">
          <div className="mb-1 flex gap-1 px-1"><span className="h-1.5 w-1.5 rounded-full bg-rose-400" /><span className="h-1.5 w-1.5 rounded-full bg-amber-400" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /></div>
          <ProductArt art="mt" imageUrl={byArt('mt').image_url} className="h-44 rounded-lg sm:h-56" />
        </div>
        <div className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-2xl bg-gradient-to-b from-slate-300 to-slate-400 shadow-lg" />
      </div>

      {/* Tablet */}
      <div className="absolute bottom-4 left-0 w-[40%] -rotate-6 sm:bottom-2 sm:left-2">
        <div className="rounded-[1.4rem] border-[7px] border-brand-ink bg-brand-ink shadow-card">
          <ProductArt art="bm" imageUrl={byArt('bm').image_url} className="h-40 rounded-xl sm:h-48" />
        </div>
      </div>

      {/* Telefon */}
      <div className="absolute bottom-0 right-1 w-[29%] rotate-6 sm:right-4">
        <div className="relative rounded-[1.6rem] border-[6px] border-brand-ink bg-brand-ink shadow-card">
          <div className="absolute left-1/2 top-1 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-brand-ink" />
          <ProductArt art="jw" imageUrl={byArt('jw').image_url} className="h-52 rounded-[1.1rem] sm:h-60" />
        </div>
      </div>

      {/* Watak & objek terapung */}
      <Floating className="-left-1 top-0 sm:-left-4" delay={0.2}>
        <div className="flex items-center gap-2 rounded-2xl border border-purple-100 bg-white px-3 py-2 shadow-soft">
          <span className="text-3xl">👦🏽</span>
          <div className="leading-tight"><div className="text-[10px] font-bold text-slate-400">SUBJEK TERAS</div><div className="text-xs font-extrabold text-brand-purple">BM • BI • MT • JAWI</div></div>
        </div>
      </Floating>
      <Floating className="-right-1 top-2 sm:-right-3" rev delay={0.6}>
        <div className="flex items-center gap-1.5 rounded-2xl bg-brand-yellow px-3 py-2 text-xs font-extrabold text-brand-ink shadow-soft">
          <span className="text-xl">🏆</span> +100 BINTANG
        </div>
      </Floating>
      <Floating className="right-[30%] top-[44%] hidden sm:block" delay={1.1}>
        <div className="flex items-center gap-1 rounded-2xl bg-white px-2.5 py-1.5 shadow-soft"><span className="text-2xl">👧🏻</span><span className="text-[11px] font-extrabold text-brand-blue">Yeay!</span></div>
      </Floating>
      <Floating className="left-[38%] -top-4 sm:-top-6" rev delay={0.9}>
        <div className="flex gap-1 font-display text-sm font-extrabold">
          <span className="rounded-lg bg-brand-purple px-2 py-0.5 text-white shadow">A</span>
          <span className="rounded-lg bg-orange-500 px-2 py-0.5 text-white shadow">123</span>
          <span className="rounded-lg bg-emerald-600 px-2 py-0.5 text-white shadow">ب</span>
        </div>
      </Floating>
      <Floating className="bottom-[38%] left-[34%] text-3xl" delay={1.4}>🪙</Floating>
      <Floating className="bottom-[50%] -left-2 text-3xl sm:left-0" rev delay={0.3}>📚</Floating>
      <Floating className="right-[2%] top-[38%] text-3xl" delay={1.8}>⭐</Floating>
      <Floating className="bottom-[2%] left-[42%] text-2xl" rev delay={0.5}>✏️</Floating>
      <Floating className="-bottom-3 left-[48%] hidden rounded-2xl border border-blue-100 bg-white px-3 py-1.5 text-xs font-extrabold text-brand-blue shadow-soft sm:block" delay={2.1}>🗺️ Peta Pengembaraan</Floating>
    </div>
  );
}

export default function Hero() {
  const { comboPricing } = useStore();
  const perks = [
    { icon: Layers, label: '30 Level Setiap Game', cls: 'bg-purple-100 text-brand-purple' },
    { icon: Sparkles, label: 'Grafik 3D Menarik', cls: 'bg-blue-100 text-brand-blue' },
    { icon: Trophy, label: 'Pembelajaran Sambil Bermain', cls: 'bg-amber-100 text-amber-600' }
  ];

  return (
    <section id="utama" className="relative -mt-[72px] overflow-hidden bg-gradient-to-b from-brand-lavender via-white to-white pb-16 pt-[104px] lg:pb-24 lg:pt-[120px]">
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-brand-purple/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-40 h-80 w-80 rounded-full bg-brand-blue/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(84,37,184,0.08)_1px,transparent_0)] [background-size:28px_28px]" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="text-center lg:col-span-6 lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 text-[10px] font-extrabold text-brand-purple shadow-sm sm:text-xs">
            <Sparkles className="h-4 w-4 shrink-0 fill-brand-yellow text-amber-500" />
            <span>CIPTA DIGITAL EDU GAME COLLECTION<span className="hidden sm:inline"> • DARJAH 1, 2 & 3</span></span>
          </div>

          <h1 className="mb-5 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.1rem]">
            ANAK BELAJAR,
            <br />
            <span className="text-gradient">ANAK BERMAIN,</span>
            <br />
            <span className="relative inline-block">
              ANAK CEMERLANG!
              <span className="absolute -bottom-0.5 left-0 -z-10 h-4 w-full -rotate-1 rounded-full bg-brand-yellow/70" />
            </span>
          </h1>

          <p className="mx-auto mb-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
            Pengalaman pembelajaran digital yang menyeronokkan melalui <strong className="text-brand-ink">{comboPricing.gameCount || 5} permainan interaktif</strong> khas untuk anak-anak Darjah 1, 2 dan 3.
          </p>

          <ul className="mb-8 grid grid-cols-3 gap-2 sm:gap-2.5">
            {perks.map(({ icon: Icon, label, cls }) => (
              <li key={label} className="flex flex-col items-center gap-1.5 rounded-2xl border border-purple-100 bg-white p-2.5 text-center shadow-sm sm:flex-row sm:gap-2.5 sm:p-3 sm:text-left">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${cls}`}><Icon className="h-5 w-5" /></span>
                <span className="text-[11px] font-bold leading-tight sm:text-sm">{label}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link to="/#koleksi-game" className="btn-primary shine px-8 py-4 text-base">
              TEROKA KOLEKSI GAME <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/#demo-percuma" className="btn-ghost px-7 py-4 text-base">
              <Play className="h-5 w-5 fill-brand-purple" /> CUBA DEMO PERCUMA
            </Link>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4 text-xs font-bold text-slate-500 lg:justify-start">
            <span className="flex items-center gap-1"><Smartphone className="h-4 w-4 text-brand-purple" /> Telefon</span>
            <span className="flex items-center gap-1"><Tablet className="h-4 w-4 text-brand-blue" /> iPad / Tablet</span>
            <span className="flex items-center gap-1"><Monitor className="h-4 w-4 text-emerald-600" /> Komputer</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <DeviceShowcase />
        </div>
      </div>
    </section>
  );
}
