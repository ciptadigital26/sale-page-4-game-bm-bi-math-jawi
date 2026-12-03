import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Gift, Loader2, MessageCircle, ShieldCheck, Trash2, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { postJSON } from '../lib/api.js';
import { track } from '../lib/analytics.js';
import { formatWhatsapp, paymentWhatsapp } from '../lib/contact.js';
import { saveLastOrder } from './OrderPlaced.jsx';
import { formatRM, validateCustomer } from '../../shared/pricing.js';

const FORM_KEY = 'cd_checkout_form';

/** No. rujukan sementara jika server pesanan belum disambungkan (pesanan tetap sampai melalui WhatsApp). */
function localRef() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(5));
  return `CD-${ymd}-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('')}`;
}

export default function Checkout() {
  const { lines, total, cart, remove, clear } = useCart();
  const { comboPricing, contact } = useStore();
  const navigate = useNavigate();
  const waNumber = paymentWhatsapp(contact);
  const [form, setForm] = useState(() => {
    try {
      return { name: '', email: '', phone: '', ...JSON.parse(sessionStorage.getItem(FORM_KEY) || '{}'), agree: false, website: '' };
    } catch {
      return { name: '', email: '', phone: '', agree: false, website: '' };
    }
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Checkout | Cipta Digital';
    if (lines.length) track('begin_checkout', { currency: 'MYR', value: total });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      const { name, email, phone } = form;
      sessionStorage.setItem(FORM_KEY, JSON.stringify({ name, email, phone }));
    } catch {
      /* abaikan */
    }
  }, [form]);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    const v = validateCustomer(form);
    const errs = { ...v.errors };
    if (!form.agree) errs.agree = 'Sila tandakan persetujuan anda.';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSubmitting(true);
    let order;
    try {
      const res = await postJSON('/api/checkout', { ...v.value, agree: form.agree, website: form.website, cart });
      order = { ref: res.ref, token: res.token, items: res.items, total: res.total };
    } catch (err) {
      // Server pesanan belum disambungkan → teruskan terus ke WhatsApp dengan rujukan sementara
      if (['NOT_CONFIGURED', 'API_MISSING', 'NETWORK'].includes(err.code)) {
        order = { ref: localRef(), token: null, items: lines.map((l) => ({ name: l.name, price: l.price })), total };
      } else {
        setSubmitError(err.message);
        if (err.fields) setErrors(err.fields);
        setSubmitting(false);
        return;
      }
    }
    const placed = { ...order, name: v.value.name, email: v.value.email, phone: v.value.phone, createdAt: new Date().toISOString() };
    saveLastOrder(placed);
    track('generate_lead', { currency: 'MYR', value: placed.total, transaction_id: placed.ref });
    clear();
    const q = new URLSearchParams({ ref: placed.ref, ...(placed.token ? { t: placed.token } : {}) });
    navigate(`/pesanan?${q}`, { state: placed, replace: true });
  };

  if (lines.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <div className="mb-4 text-6xl">🛒</div>
        <h1 className="mb-2 font-display text-3xl font-extrabold">Troli anda kosong</h1>
        <p className="mb-8 text-slate-600">Pilih game atau Pakej Combo untuk meneruskan.</p>
        <Link to="/#koleksi-game" className="btn-primary px-6 py-3.5">Lihat Koleksi Game</Link>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-brand-lavender to-white pb-20 pt-8">
      <div className="container-x max-w-5xl">
        <Link to="/#koleksi-game" className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-purple hover:underline">
          <ArrowLeft className="h-4 w-4" /> Kembali ke koleksi
        </Link>
        <h1 className="mb-8 font-display text-4xl font-extrabold">Checkout Pembelian</h1>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Borang */}
          <form onSubmit={submit} noValidate className="card order-2 space-y-5 p-6 sm:p-8 lg:order-1 lg:col-span-3">
            <>
                <div>
                  <h2 className="font-display text-xl font-extrabold">Maklumat Pembeli</h2>
                  <p className="text-sm text-slate-500">Pautan akses game akan dihantar ke WhatsApp & e-mel ini.</p>
                </div>

                {submitError && (
                  <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-bold text-rose-700" role="alert">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {submitError}
                  </div>
                )}

                {/* Perangkap bot — tersembunyi daripada pengguna */}
                <input type="text" name="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <Field label="Nama Ibu Bapa / Pembeli" error={errors.name}>
                  <input className="input" autoComplete="name" placeholder="Contoh: Ahmad bin Ismail" value={form.name} onChange={set('name')} aria-invalid={Boolean(errors.name)} />
                </Field>
                <Field label="Alamat E-mel" error={errors.email}>
                  <input className="input" type="email" inputMode="email" autoComplete="email" placeholder="nama@email.com" value={form.email} onChange={set('email')} aria-invalid={Boolean(errors.email)} />
                </Field>
                <Field label="Nombor Telefon (WhatsApp)" error={errors.phone}>
                  <input className="input" type="tel" inputMode="tel" autoComplete="tel" placeholder="Contoh: 0123456789" value={form.phone} onChange={set('phone')} aria-invalid={Boolean(errors.phone)} />
                </Field>

                <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm ${errors.agree ? 'border-rose-300 bg-rose-50' : 'border-slate-200'}`}>
                  <input type="checkbox" checked={form.agree} onChange={set('agree')} className="mt-0.5 h-5 w-5 accent-brand-purple" />
                  <span>
                    Saya bersetuju dengan <Link to="/halaman/terma" target="_blank" className="font-bold text-brand-purple underline">Terma & Syarat</Link> dan{' '}
                    <Link to="/halaman/refund" target="_blank" className="font-bold text-brand-purple underline">Polisi Refund</Link>.
                  </span>
                </label>

                <button type="submit" disabled={submitting} className="btn shine w-full bg-[#25D366] py-4 text-base text-white shadow-lg shadow-emerald-500/30 hover:brightness-95">
                  {submitting ? <><Loader2 className="h-5 w-5 animate-spin" /> Menyediakan pesanan…</> : <><MessageCircle className="h-5 w-5" /> HANTAR PESANAN & BAYAR VIA WHATSAPP</>}
                </button>
                <div className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Pembayaran diselesaikan melalui WhatsApp rasmi Cipta Digital <strong className="whitespace-nowrap">{formatWhatsapp(waNumber)}</strong>. Kami tidak akan meminta kata laluan perbankan, nombor kad atau kod TAC anda.
                  </span>
                </div>
            </>
          </form>

          {/* Ringkasan */}
          <aside className="order-1 lg:order-2 lg:col-span-2">
            <div className="card sticky top-24 p-6">
              <h2 className="mb-4 font-display text-xl font-extrabold">Ringkasan Pesanan</h2>
              <div className="space-y-3">
                {lines.map((l) => (
                  <div key={l.id} className="flex items-start justify-between gap-3 rounded-2xl bg-brand-lavender/60 p-3">
                    <div>
                      <div className="text-sm font-extrabold">{l.name}</div>
                      {l.kind === 'combo' && comboPricing.bonus && (
                        <div className="mt-0.5 flex items-center gap-1 text-xs font-bold text-amber-700"><Gift className="h-3.5 w-3.5" /> + {comboPricing.bonus.name} PERCUMA</div>
                      )}
                      <div className="text-sm font-extrabold text-brand-purple">{formatRM(l.price)}</div>
                    </div>
                    {!submitting && (
                      <button onClick={() => remove(l.kind === 'combo' ? 'combo' : l.id)} aria-label={`Buang ${l.name}`} className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-rose-500"><Trash2 className="h-4 w-4" /></button>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="font-bold text-slate-600">Jumlah</span>
                <span className="font-display text-3xl font-extrabold text-brand-purple">{formatRM(total)}</span>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] font-bold text-slate-500">
                <MessageCircle className="h-4 w-4 text-[#25D366]" /> Bayaran melalui WhatsApp
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="label">{label} *</span>
      {children}
      {error && <span className="mt-1 block text-xs font-bold text-rose-600">{error}</span>}
    </label>
  );
}
