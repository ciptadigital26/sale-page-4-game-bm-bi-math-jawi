import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Lock, Clock } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { formatWhatsapp, whatsappLink } from '../lib/contact.js';

const SOCIALS = [
  { key: 'whatsapp', label: 'WhatsApp', cls: 'hover:bg-[#25D366]' },
  { key: 'facebook', label: 'Facebook', cls: 'hover:bg-[#1877F2]' },
  { key: 'tiktok', label: 'TikTok', cls: 'hover:bg-black' },
  { key: 'telegram', label: 'Telegram', cls: 'hover:bg-[#229ED9]' }
];

export default function Footer() {
  const { contact } = useStore();
  const hrefFor = (key) => (key === 'whatsapp' ? whatsappLink(contact.whatsapp) : contact[key]);
  const socials = SOCIALS.filter((s) => hrefFor(s.key));

  return (
    <footer id="hubungi-kami" className="relative overflow-hidden bg-brand-ink pb-28 pt-16 text-slate-300 md:pb-10">
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-purple/30 blur-3xl" />
      <div className="container-x relative">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo light />
            <p className="font-display text-lg font-bold leading-snug text-white">“Teknologi Kreatif, Pembelajaran Lebih Interaktif.”</p>
            <p className="text-sm text-slate-400">CIPTA DIGITAL EDU GAME COLLECTION — permainan pendidikan interaktif untuk murid Darjah 1, 2 & 3.</p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-white">Pautan</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/halaman/tentang" className="hover:text-brand-yellow">Tentang Kami</Link></li>
              <li><Link to="/#koleksi-game" className="hover:text-brand-yellow">Koleksi Produk</Link></li>
              <li><Link to="/#pakej-combo" className="hover:text-brand-yellow">Pakej Combo 4 + 1</Link></li>
              <li><Link to="/semak" className="hover:text-brand-yellow">Semak Pembelian</Link></li>
              <li><Link to="/#hubungi-kami" className="hover:text-brand-yellow">Hubungi Kami</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-white">Polisi</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/halaman/privasi" className="hover:text-brand-yellow">Polisi Privasi</Link></li>
              <li><Link to="/halaman/terma" className="hover:text-brand-yellow">Terma & Syarat</Link></li>
              <li><Link to="/halaman/refund" className="hover:text-brand-yellow">Polisi Refund</Link></li>
              <li><Link to="/admin" className="inline-flex items-center gap-1.5 pt-1 text-xs text-slate-500 hover:text-white"><Lock className="h-3.5 w-3.5" /> Portal Admin</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-white">Hubungi Kami</h4>
            <div className="mb-5 space-y-2.5 text-sm">
              {contact.whatsapp && (
                <a href={whatsappLink(contact.whatsapp)} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-semibold text-emerald-400 hover:text-emerald-300">
                  <MessageCircle className="h-4 w-4" /> {formatWhatsapp(contact.whatsapp)}
                </a>
              )}
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-white">
                  <Mail className="h-4 w-4 text-brand-blue" /> {contact.email}
                </a>
              )}
              {contact.supportHours && (
                <div className="flex items-center gap-2 text-slate-400"><Clock className="h-4 w-4" /> {contact.supportHours}</div>
              )}
              {!contact.whatsapp && !contact.email && (
                <p className="text-xs text-slate-500">Maklumat hubungan akan dikemas kini tidak lama lagi.</p>
              )}
            </div>
            {socials.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a key={s.key} href={hrefFor(s.key)} target="_blank" rel="noreferrer" className={`rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-white transition-colors ${s.cls}`}>
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-2 pt-8 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>© 2026 Cipta Digital. All Rights Reserved.</p>
          <p>Cipta Digital Edu Game Collection</p>
        </div>
      </div>
    </footer>
  );
}
