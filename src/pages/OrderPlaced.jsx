import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Copy, Loader2, MessageCircle, RefreshCw } from 'lucide-react';
import OrderView from '../components/OrderView.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { postJSON } from '../lib/api.js';
import { track } from '../lib/analytics.js';
import { formatWhatsapp, orderMessage, paymentWhatsapp, whatsappLink } from '../lib/contact.js';

const LAST_KEY = 'cd_last_order';

export function saveLastOrder(order) {
  try {
    sessionStorage.setItem(LAST_KEY, JSON.stringify(order));
  } catch {
    /* abaikan */
  }
}

function readLastOrder(ref) {
  try {
    const o = JSON.parse(sessionStorage.getItem(LAST_KEY) || 'null');
    return o && o.ref === ref ? o : null;
  } catch {
    return null;
  }
}

/**
 * Halaman selepas pesanan dihantar: langkah terakhir ialah bayaran melalui WhatsApp.
 * Status DIBAYAR hanya datang daripada server (selepas admin mengesahkan bukti bayaran).
 */
export default function OrderPlaced() {
  const [params] = useSearchParams();
  const { state } = useLocation();
  const { contact } = useStore();
  const toast = useToast();
  const ref = params.get('ref') || '';
  const token = params.get('t') || '';
  const waNumber = paymentWhatsapp(contact);

  const [placed] = useState(() => (state?.ref === ref ? state : readLastOrder(ref)));
  const [server, setServer] = useState(null);
  const [error, setError] = useState(null);
  const [checking, setChecking] = useState(false);

  const check = useCallback(async () => {
    if (!ref || !token) return;
    setChecking(true);
    try {
      const { order } = await postJSON('/api/order-status', { ref, token });
      setServer(order);
      setError(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setChecking(false);
    }
  }, [ref, token]);

  useEffect(() => {
    document.title = 'Pesanan Diterima | Cipta Digital';
    check();
  }, [check]);

  const paid = server?.status === 'PAID';
  useEffect(() => {
    if (!paid) return;
    const key = `cd_tracked_${server.ref}`;
    try {
      if (!sessionStorage.getItem(key)) {
        track('purchase', { transaction_id: server.ref, currency: 'MYR', value: server.total });
        sessionStorage.setItem(key, '1');
      }
    } catch {
      /* abaikan */
    }
  }, [paid, server]);

  const order = server || (placed && { ref: placed.ref, status: 'PENDING', items: placed.items, total: placed.total });

  if (!order) {
    return (
      <div className="container-x max-w-xl py-20 text-center">
        {checking ? (
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-brand-purple" />
        ) : (
          <>
            <div className="mb-4 text-6xl">🔎</div>
            <h1 className="mb-2 font-display text-3xl font-extrabold">Pesanan tidak ditemui</h1>
            <p className="mb-8 text-slate-600">{error || 'Pautan pesanan tidak lengkap. Sila semak pesanan anda menggunakan No. Rujukan dan e-mel.'}</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/semak" className="btn-primary px-6 py-3.5">Semak Pembelian</Link>
              <a href={whatsappLink(waNumber, 'Salam Cipta Digital, saya perlukan bantuan tentang pesanan saya.')} target="_blank" rel="noreferrer" className="btn bg-[#25D366] px-6 py-3.5 text-white hover:brightness-95">
                <MessageCircle className="h-5 w-5" /> WhatsApp Kami
              </a>
            </div>
          </>
        )}
      </div>
    );
  }

  const message = orderMessage({
    ref: order.ref,
    items: order.items,
    total: order.total,
    name: placed?.name || server?.customerName || '',
    email: placed?.email || server?.email || '',
    phone: placed?.phone || '-'
  });
  const waUrl = whatsappLink(waNumber, message);

  const copyRef = async () => {
    try {
      await navigator.clipboard.writeText(order.ref);
      toast('No. Rujukan disalin.');
    } catch {
      toast(`No. Rujukan: ${order.ref}`);
    }
  };

  return (
    <div className="bg-gradient-to-b from-brand-lavender to-white pb-20 pt-8">
      <div className="container-x max-w-2xl">
        <div className="card p-6 text-center sm:p-10">
          {paid ? (
            <>
              <CheckCircle2 className="mx-auto mb-3 h-16 w-16 text-emerald-500" />
              <h1 className="mb-2 font-display text-3xl font-extrabold">Pembayaran Disahkan! 🎉</h1>
              <p className="mb-6 text-slate-600">Terima kasih, <strong>{server.customerName}</strong>. Pautan akses game anda tersedia di bawah.</p>
            </>
          ) : (
            <>
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-4xl">📝</div>
              <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-emerald-700">Pesanan diterima • Langkah terakhir</div>
              <h1 className="mb-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl">Lengkapkan Bayaran melalui WhatsApp</h1>
              <p className="mx-auto mb-6 max-w-md text-slate-600">
                Tekan butang di bawah untuk menghantar butiran pesanan anda ke WhatsApp rasmi Cipta Digital. Pasukan kami akan memberikan maklumat bayaran.
              </p>

              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => track('contact', { method: 'whatsapp', place: 'order_page', transaction_id: order.ref })}
                className="btn shine w-full bg-[#25D366] py-5 text-lg text-white shadow-xl shadow-emerald-500/30 hover:brightness-95"
              >
                <MessageCircle className="h-6 w-6" /> BAYAR MELALUI WHATSAPP
              </a>
              <div className="mt-2 text-sm font-bold text-slate-500">{formatWhatsapp(waNumber)}</div>

              <ol className="mx-auto mt-7 grid max-w-lg gap-2 text-left text-sm sm:grid-cols-2">
                {[
                  'Hantar mesej pesanan ke WhatsApp kami',
                  'Terima maklumat akaun untuk bayaran',
                  'Hantar resit / bukti bayaran di WhatsApp',
                  'Terima pautan akses game selepas disahkan'
                ].map((t, i) => (
                  <li key={t} className="flex items-start gap-2.5 rounded-2xl bg-slate-50 p-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-purple text-xs font-extrabold text-white">{i + 1}</span>
                    <span className="font-semibold text-slate-700">{t}</span>
                  </li>
                ))}
              </ol>
            </>
          )}

          <div className="mt-8">
            <OrderView order={order} />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm">
            <button onClick={copyRef} className="inline-flex items-center gap-1.5 font-bold text-brand-purple hover:underline">
              <Copy className="h-4 w-4" /> Salin No. Rujukan
            </button>
            {token && !paid && (
              <button onClick={check} disabled={checking} className="inline-flex items-center gap-1.5 font-bold text-brand-purple hover:underline">
                {checking ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />} Semak status bayaran
              </button>
            )}
            <Link to="/" className="font-bold text-slate-500 hover:underline">Kembali ke laman utama</Link>
          </div>
          {!paid && (
            <p className="mt-4 text-xs text-slate-500">
              Simpan No. Rujukan anda. Status akan bertukar kepada <strong>DIBAYAR</strong> selepas pasukan kami mengesahkan bukti bayaran.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
