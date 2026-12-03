import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, XCircle, ExternalLink, Gift, MessageCircle, Mail } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { paymentWhatsapp, whatsappLink } from '../lib/contact.js';
import { formatRM } from '../../shared/pricing.js';

export const STATUS_LABEL = {
  PAID: { text: 'DIBAYAR • DISAHKAN', cls: 'bg-emerald-100 text-emerald-800', icon: CheckCircle2 },
  PENDING: { text: 'MENUNGGU BAYARAN', cls: 'bg-amber-100 text-amber-800', icon: Clock },
  FAILED: { text: 'TIDAK BERJAYA', cls: 'bg-rose-100 text-rose-800', icon: XCircle },
  CANCELLED: { text: 'DIBATALKAN', cls: 'bg-slate-200 text-slate-700', icon: XCircle }
};

export function StatusChip({ status }) {
  const s = STATUS_LABEL[status] || STATUS_LABEL.PENDING;
  const Icon = s.icon;
  return <span className={`chip ${s.cls}`}><Icon className="h-3.5 w-3.5" /> {s.text}</span>;
}

/** Butiran pesanan + pautan akses (jika dibayar). */
export default function OrderView({ order }) {
  const { contact } = useStore();
  const wa = paymentWhatsapp(contact);
  return (
    <div className="space-y-4 text-left">
      <div className="rounded-2xl bg-brand-lavender/60 p-4 text-sm">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-extrabold">No. Rujukan: <span className="font-mono text-brand-purple">{order.ref}</span></span>
          <StatusChip status={order.status} />
        </div>
        <ul className="space-y-1">
          {order.items.map((i) => (
            <li key={i.name} className="flex justify-between gap-3"><span>{i.name}</span><span className="font-bold">{formatRM(i.price)}</span></li>
          ))}
        </ul>
        <div className="mt-2 flex justify-between border-t border-purple-200 pt-2 font-extrabold">
          <span>Jumlah</span><span className="text-brand-purple">{formatRM(order.total)}</span>
        </div>
      </div>

      {order.status === 'PAID' && order.access && (
        <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-4">
          <div className="mb-3 text-xs font-extrabold uppercase tracking-wide text-emerald-800">🎮 Pautan Akses Game Anda</div>
          <div className="space-y-2">
            {order.access.map((a) =>
              a.url ? (
                <a key={a.id} href={a.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 text-sm font-bold shadow-sm transition hover:-translate-y-0.5 hover:text-brand-blue">
                  <span className="flex items-center gap-2">{a.bonus && <Gift className="h-4 w-4 text-amber-600" />}{a.name}{a.bonus && <span className="chip bg-amber-100 py-0.5 text-[10px] text-amber-800">BONUS</span>}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              ) : (
                <div key={a.id} className="rounded-xl bg-white p-3 text-sm">
                  <div className="font-bold">{a.name}</div>
                  <div className="text-xs text-slate-500">Pautan sedang disediakan — pasukan kami akan menghubungi anda.</div>
                </div>
              )
            )}
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Simpan No. Rujukan anda. Anda boleh melihat pautan ini semula di halaman <Link to="/semak" className="font-bold text-brand-purple underline">Semak Pembelian</Link>.
          </p>
        </div>
      )}

      {(wa || contact.email) && (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="text-slate-500">Perlukan bantuan?</span>
          {wa && (
            <a href={whatsappLink(wa, `Salam, saya perlukan bantuan untuk pesanan ${order.ref}.`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:underline"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
          )}
          {contact.email && <a href={`mailto:${contact.email}?subject=${encodeURIComponent(`Pesanan ${order.ref}`)}`} className="inline-flex items-center gap-1 font-bold text-brand-blue hover:underline"><Mail className="h-3.5 w-3.5" /> E-mel</a>}
        </div>
      )}
    </div>
  );
}
