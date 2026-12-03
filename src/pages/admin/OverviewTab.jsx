import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { adminApi } from './adminApi.js';
import { Panel } from './ui.jsx';
import { formatRM } from '../../../shared/pricing.js';

export default function OverviewTab({ mode, goTo }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    Promise.all([adminApi.listOrders().catch(() => []), adminApi.listProducts(), adminApi.getSettings(), adminApi.listFaqs()]).then(
      ([orders, products, settings, faqs]) => setData({ orders, products, settings, faqs })
    );
  }, []);

  if (!data) return <Panel title="Ringkasan"><p className="text-sm text-slate-500">Memuatkan…</p></Panel>;
  const { orders, products, settings, faqs } = data;
  const paid = orders.filter((o) => o.status === 'PAID');
  const revenue = paid.reduce((s, o) => s + Number(o.total), 0);
  const today = new Date().toDateString();
  const paidToday = paid.filter((o) => new Date(o.paid_at || o.created_at).toDateString() === today);

  // Senarai semak persediaan
  const checks = [
    { ok: mode === 'supabase', label: 'Supabase disambungkan', tab: null },
    { ok: products.filter((p) => p.active).every((p) => p.game_url), label: 'Semua produk aktif mempunyai pautan game', tab: 'products' },
    { ok: Boolean(settings.contact.whatsapp || settings.contact.email), label: 'Maklumat hubungan (WhatsApp / e-mel) ditetapkan', tab: 'settings' },
    { ok: !faqs.some((f) => f.needs_review), label: 'Jawapan FAQ yang ditanda “perlu disemak” telah dikemas kini', tab: 'faq' },
    { ok: !Object.values(settings.pages || {}).some((p) => String(p.body).includes('DRAF')), label: 'Polisi Privasi, Terma & Refund telah dimuktamadkan', tab: 'settings' }
  ];

  const stats = [
    { label: 'Jualan disahkan', value: formatRM(revenue) },
    { label: 'Pesanan dibayar', value: paid.length },
    { label: 'Dibayar hari ini', value: paidToday.length },
    { label: 'Menunggu bayaran', value: orders.filter((o) => o.status === 'PENDING').length }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-xs font-bold uppercase text-slate-500">{s.label}</div>
            <div className="mt-1 font-display text-3xl font-extrabold text-brand-purple">{s.value}</div>
          </div>
        ))}
      </div>
      <Panel title="Senarai Semak Pelancaran" desc="Lengkapkan perkara ini sebelum laman digunakan untuk jualan sebenar.">
        <ul className="space-y-2">
          {checks.map((c) => (
            <li key={c.label} className={`flex items-center justify-between gap-3 rounded-xl p-3 text-sm ${c.ok ? 'bg-emerald-50' : 'bg-amber-50'}`}>
              <span className="flex items-center gap-2 font-semibold">
                {c.ok ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <AlertTriangle className="h-4 w-4 text-amber-600" />} {c.label}
              </span>
              {!c.ok && c.tab && <button onClick={() => goTo(c.tab)} className="shrink-0 text-xs font-bold text-brand-purple hover:underline">Betulkan →</button>}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-slate-500">Bayaran diterima melalui WhatsApp (nombor ditetapkan di tab Hubungan & Halaman). Sahkan bayaran di tab Pesanan. Konfigurasi e-mel dibuat melalui pemboleh ubah persekitaran server (lihat README) supaya kunci rahsia tidak terdedah.</p>
      </Panel>
    </div>
  );
}
