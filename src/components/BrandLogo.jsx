/** Logo CIPTA DIGITAL — ikon gabungan huruf C (kuning) & D (putih) dengan bintang. */
export function LogoMark({ className = 'h-11 w-11' }) {
  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple via-[#3E4CE0] to-brand-blue shadow-lg shadow-brand-purple/30 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-[72%] w-[72%]" fill="none" aria-hidden="true">
        <path d="M30 12C18.95 12 10 20.95 10 32s8.95 20 20 20" stroke="#FFD447" strokeWidth="7" strokeLinecap="round" />
        <path d="M27 17h7c9.39 0 17 6.72 17 15s-7.61 15-17 15h-7V17Z" stroke="#FFFFFF" strokeWidth="6" strokeLinejoin="round" />
        <path d="m35 25.5 1.9 4 4.4.6-3.2 3 .8 4.4-3.9-2.1-3.9 2.1.8-4.4-3.2-3 4.4-.6 1.9-4Z" fill="#FFD447" />
      </svg>
      <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-brand-yellow" />
    </span>
  );
}

export default function BrandLogo({ light = false, size = 'md' }) {
  return (
    <span className="group flex shrink-0 select-none items-center gap-2.5 whitespace-nowrap">
      <LogoMark className={`${size === 'lg' ? 'h-14 w-14' : 'h-11 w-11'} transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105`} />
      <span className="leading-none">
        <span className={`block font-display font-extrabold tracking-tight ${size === 'lg' ? 'text-2xl' : 'text-[1.35rem]'} ${light ? 'text-white' : 'text-brand-purple'}`}>
          CIPTA <span className={light ? 'text-brand-yellow' : 'text-brand-blue'}>DIGITAL</span>
        </span>
        <span className={`mt-0.5 block text-[10px] font-bold uppercase tracking-[0.18em] ${light ? 'text-purple-200' : 'text-slate-500'}`}>
          Edu Game Studio
        </span>
      </span>
    </span>
  );
}
