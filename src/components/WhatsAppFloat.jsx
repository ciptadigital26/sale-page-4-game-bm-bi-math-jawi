import { useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { track } from '../lib/analytics.js';
import { whatsappLink } from '../lib/contact.js';

/** Ikon WhatsApp rasmi (SVG ringkas). */
function WaIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.67c-2 0-3.96-.54-5.67-1.56l-.4-.24-3.97 1.04 1.06-3.86-.26-.4A10.6 10.6 0 0 1 5.4 16c0-5.87 4.77-10.64 10.64-10.64 5.86 0 10.63 4.77 10.63 10.64 0 5.86-4.77 10.67-10.63 10.67Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.08 1.3 3.3.16.2 2.25 3.43 5.44 4.81.76.33 1.35.52 1.81.67.76.24 1.46.2 2 .12.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

/** Butang WhatsApp terapung — untuk pertanyaan & bayaran, sentiasa kelihatan di halaman awam. */
export default function WhatsAppFloat() {
  const { contact } = useStore();
  const { pathname } = useLocation();
  if (!contact.whatsapp || pathname === '/pesanan') return null;
  const href = whatsappLink(
    contact.whatsapp,
    'Salam Cipta Digital 👋\nSaya ingin bertanya / membuat bayaran untuk Koleksi Edu Game Cipta Digital.'
  );
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={() => track('contact', { method: 'whatsapp', place: 'floating' })}
      aria-label="Tanya atau bayar melalui WhatsApp"
      className="group fixed bottom-[96px] right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-emerald-600/30 ring-4 ring-white transition hover:-translate-y-0.5 hover:brightness-95 md:bottom-6 md:right-6 md:py-3 md:pl-3.5 md:pr-5"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30 motion-reduce:hidden" />
      <WaIcon className="h-7 w-7 shrink-0" />
      <span className="hidden text-left leading-tight md:block">
        <span className="block text-[10px] font-bold uppercase tracking-wider opacity-90">Tanya & Bayar</span>
        <span className="block text-sm font-extrabold">via WhatsApp</span>
      </span>
    </a>
  );
}
