import { useEffect, useRef, useState } from 'react';

/**
 * Ilustrasi paparan game untuk kad produk.
 * Jika admin menetapkan `imageUrl`, gambar sebenar dipaparkan dahulu.
 */
export default function ProductArt({ art, imageUrl, name = '', className = 'h-56' }) {
  const [broken, setBroken] = useState(false);

  if (imageUrl && !broken) {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 ${className}`}>
        <img
          src={imageUrl}
          alt={`Paparan game ${name}`}
          loading="lazy"
          decoding="async"
          onError={() => setBroken(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const base = `relative w-full select-none overflow-hidden rounded-2xl ${className}`;

  switch (art) {
    case 'bm':
      return (
        <div className={`${base} flex flex-col justify-between border-2 border-sky-200 bg-gradient-to-b from-[#7DD3FC] via-[#BAE6FD] to-[#6EE7B7] p-3`} aria-label="Paparan game Sekolahku RP">
          <div className="relative flex items-start justify-center pt-0.5">
            <div className="relative flex h-8 w-11 flex-col items-center justify-end rounded-t-sm border-2 border-[#991B1B] bg-[#FDE68A]">
              <div className="-mt-2 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-slate-700 bg-white text-[7px]">🕒</div>
              <div className="mt-0.5 h-3.5 w-3 rounded-t-sm bg-[#0F766E]" />
            </div>
            <div className="animate-float absolute right-3 top-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F59E0B] bg-[#FACC15] text-xs shadow-md">☀️</div>
          </div>
          <div className="z-10 -mt-1 text-center">
            <div className="text-stroke font-display text-[22px] font-extrabold leading-none tracking-tight text-[#FACC15]">SEKOLAHKU</div>
            <div className="text-stroke mt-0.5 font-display text-lg font-extrabold leading-none text-[#FACC15]">RP</div>
          </div>
          <div className="z-10 mx-auto rounded-full border-b-2 border-[#DB2777] bg-[#F472B6] px-4 py-1 text-[11px] font-extrabold text-white shadow-sm">Bahasa Melayu Adventure</div>
          <div className="-mx-3 -mb-3 mt-1 flex flex-col items-center bg-[#65C466] px-3 pb-2.5 pt-2">
            <div className="mb-1.5 flex items-center justify-center gap-2 text-lg">
              <span>👦🏽</span><span>📚</span><span>👧🏻</span><span>✏️</span>
            </div>
            <div className="w-full max-w-[200px] rounded-full bg-white px-2.5 py-1 text-center text-[10px] font-extrabold text-slate-900">Darjah 1 • 2 • 3 | KSSR Semakan</div>
          </div>
        </div>
      );

    case 'bi':
      return (
        <div className={`${base} flex flex-col justify-between border-2 border-indigo-900 bg-gradient-to-b from-[#1A1446] via-[#272063] to-[#3B338C] p-3 text-white`} aria-label="Paparan game Gemva English">
          <div className="flex justify-between">
            <span className="text-xs">✨</span>
            <span className="rounded-full bg-[#16A34A] px-2 py-0.5 text-[9px] font-extrabold">✓ Tersimpan</span>
          </div>
          <div className="-mt-1 text-center">
            <div className="mb-0.5 flex items-center justify-center gap-1.5 text-base"><span>🗡️</span><span>📖</span><span>✨</span></div>
            <div className="font-display text-xl font-extrabold leading-none tracking-tight text-[#FACC15]" style={{ textShadow: '0 2px 0 #7C2D12' }}>GEMVA ENGLISH</div>
            <div className="mt-0.5 text-[10px] font-extrabold tracking-wider text-amber-100">WORDS OF POWER</div>
          </div>
          <div className="my-1 rounded-xl border border-[#FACC15]/70 bg-white/10 px-2.5 py-2 text-center backdrop-blur-sm">
            <div className="mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-b from-amber-300 to-amber-500 text-sm">🤺</div>
            <div className="text-xs font-extrabold leading-tight text-[#FBBF24]">Welcome Back, Hero!</div>
            <div className="text-[9px] font-semibold text-slate-200">Level 1 • Monster 5</div>
          </div>
          <div className="w-full rounded-xl bg-gradient-to-r from-[#22C55E] to-[#14B8A6] py-1.5 text-center text-[10px] font-extrabold text-slate-950">▶ SAMBUNG MAIN</div>
        </div>
      );

    case 'mt':
      return (
        <div className={`${base} flex flex-col justify-between border-2 border-sky-200 bg-[#EBF3FA] p-3 text-slate-900`} aria-label="Paparan game Gemva Math Block Master">
          <div className="flex items-center justify-between gap-1 rounded-full border border-slate-100 bg-white px-2.5 py-1 text-[9px] font-extrabold">
            <span className="text-amber-600">⭐ 2 Bintang</span>
            <span className="text-orange-600">🪙 146 Syiling</span>
            <span className="rounded bg-[#0284C7] px-1.5 py-0.5 text-[8px] text-white">🔊 ON</span>
          </div>
          <div className="my-0.5 flex items-center justify-center gap-1.5">
            {['#0EA5E9', '#FACC15', '#EC4899', '#22C55E', '#8B5CF6', '#F97316'].map((c, i) => (
              <span key={c} className={`h-4 w-4 rounded shadow-sm ${i % 2 ? 'animate-float' : 'animate-float-rev'}`} style={{ background: c, animationDelay: `${i * 0.3}s` }} />
            ))}
          </div>
          <div className="text-center leading-none">
            <div className="font-display text-lg font-extrabold tracking-tight"><span className="text-[#0284C7]">GEMVA </span><span className="text-[#7C3AED]">MATH</span></div>
            <div className="mt-0.5 font-display text-lg font-extrabold tracking-tight"><span className="text-[#EA580C]">BLOCK </span><span className="text-[#16A34A]">MASTER</span></div>
            <div className="mt-1 text-[9px] font-extrabold text-slate-700">“Jawab, Susun, Pecahkan dan Menang!”</div>
          </div>
          <div className="mt-1 space-y-1.5">
            <div className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#10B981] px-3 py-1.5 text-[10px] font-extrabold text-white">▶ PLAY GAME • 30 Level</div>
            <div className="w-full rounded-lg bg-[#0284C7] px-3 py-1 text-center text-[9px] font-extrabold text-white">🗺️ LEVEL MAP</div>
          </div>
        </div>
      );

    case 'jw':
      return (
        <div className={`${base} flex flex-col justify-between border-2 border-blue-200 bg-gradient-to-b from-[#2596F3] via-[#4FB3FF] to-[#7CC8FF] px-3 pt-2.5`} aria-label="Paparan game Lari Jawi">
          <div className="absolute left-3 top-14 h-3 w-8 rounded-full bg-white/90" />
          <div className="absolute right-0 top-12 h-12 w-16 -skew-y-12 border-t-4 border-[#EA580C] bg-[#FDE68A]/90" />
          <div className="z-10 text-center">
            <div className="text-stroke mb-0.5 text-base font-extrabold leading-none text-white" lang="ms-Arab">لاري جاوي</div>
            <div className="text-stroke font-display text-2xl font-extrabold leading-none tracking-tight text-[#FACC15]">LARI JAWI</div>
          </div>
          <div className="z-10 mx-auto rounded-full border-2 border-[#1E1B4B] bg-[#EC4899] px-4 py-0.5 text-[11px] font-extrabold text-white">Misi 30 Level</div>
          <div className="z-10 -mx-3 mt-1 flex flex-col items-center rounded-t-2xl border-t-2 border-[#1E1B4B] bg-white px-4 pb-2.5 pt-2">
            <div className="mb-1 flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#1E1B4B] bg-[#FEF3C7] text-xs">🏃</div>
            <div className="mb-1.5 text-[11px] font-extrabold text-[#1E1B4B]">Masuk Bilik Lari Jawi</div>
            <div className="w-full max-w-[175px] rounded-full border-2 border-[#1E1B4B] bg-[#22C55E] py-1 text-center text-[10px] font-extrabold text-white">▶ MASUK</div>
          </div>
        </div>
      );

    case 'manjali':
      return (
        <div className={`${base} flex flex-col justify-between border-2 border-lime-200 bg-gradient-to-b from-[#86EFAC] via-[#4ADE80] to-[#15803D] p-3`} aria-label="Paparan game Haiwan Manjaku">
          <div className="absolute -left-4 top-6 h-16 w-16 rounded-full bg-[#166534]/40" />
          <div className="absolute -right-3 top-2 h-14 w-14 rounded-full bg-[#14532D]/40" />
          <div className="z-10 flex justify-center gap-1 text-lg"><span className="animate-float">🌴</span><span>☀️</span><span className="animate-float-rev">🌴</span></div>
          <div className="z-10 text-center">
            <div className="text-stroke font-display text-[22px] font-extrabold leading-none text-[#FACC15]">HAIWAN</div>
            <div className="text-stroke font-display text-[22px] font-extrabold leading-none text-white">MANJAKU</div>
          </div>
          <div className="z-10 grid grid-cols-6 gap-1 rounded-xl bg-white/85 p-1.5 text-center text-lg">
            {['🦁', '🐘', '🦒', '🐒', '🐯', '🐼'].map((a, i) => (
              <span key={a} className={i % 2 ? 'animate-float' : 'animate-float-rev'} style={{ animationDelay: `${i * 0.25}s` }}>{a}</span>
            ))}
          </div>
          <div className="z-10 mx-auto rounded-full border-2 border-[#1E1B4B] bg-brand-yellow px-4 py-0.5 text-[11px] font-extrabold text-[#1E1B4B]">🎁 BONUS • 30 Level</div>
        </div>
      );

    default:
      return (
        <div className={`${base} flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-purple to-brand-blue p-4 text-center text-white`}>
          <span className="text-4xl">🎮</span>
          <span className="font-display text-2xl font-extrabold leading-tight text-brand-yellow">{name || 'Game Baharu'}</span>
          <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold">Cipta Digital Edu Game</span>
        </div>
      );
  }
}

/**
 * Versi kecil ilustrasi: dilukis pada saiz asal (200×224) kemudian diskala
 * mengikut lebar bekas, supaya teks tidak terpotong pada skrin kecil.
 */
export function MiniArt({ art, imageUrl, name }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(0.6);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / 200);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative aspect-[200/224] w-full overflow-hidden rounded-xl">
      <div className="absolute left-0 top-0 h-[224px] w-[200px] origin-top-left" style={{ transform: `scale(${scale})` }}>
        <ProductArt art={art} imageUrl={imageUrl} name={name} className="h-[224px]" />
      </div>
    </div>
  );
}
