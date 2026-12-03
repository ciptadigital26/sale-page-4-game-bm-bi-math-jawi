import { useEffect, useState } from 'react';
import { Search, Loader2, AlertCircle } from 'lucide-react';
import OrderView from '../components/OrderView.jsx';
import { postJSON } from '../lib/api.js';

export default function OrderLookup() {
  const [ref, setRef] = useState('');
  const [email, setEmail] = useState('');
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = 'Semak Pembelian | Cipta Digital';
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!ref.trim() || !email.trim()) {
      setError('Sila masukkan No. Rujukan dan e-mel.');
      return;
    }
    setLoading(true);
    setError(null);
    setOrder(null);
    try {
      const res = await postJSON('/api/order-status', { ref: ref.trim(), email: email.trim() });
      setOrder(res.order);
    } catch (err) {
      setError(err.code === 'NOT_CONFIGURED' || err.code === 'API_MISSING' ? 'Sistem semakan pesanan belum diaktifkan. Sila hubungi kami.' : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-brand-lavender to-white px-4 py-14">
      <div className="card mx-auto max-w-lg p-6 sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-lavender text-brand-purple"><Search className="h-7 w-7" /></div>
          <h1 className="font-display text-3xl font-extrabold">Semak Pembelian</h1>
          <p className="text-sm text-slate-600">Masukkan No. Rujukan pesanan (cth: CD-261202-ABCDE) dan e-mel yang digunakan semasa pembelian untuk melihat status dan pautan akses anda.</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="label">No. Rujukan Pesanan</span>
            <input className="input font-mono uppercase" placeholder="CD-XXXXXX-XXXXX" value={ref} onChange={(e) => setRef(e.target.value)} autoComplete="off" />
          </label>
          <label className="block">
            <span className="label">E-mel</span>
            <input className="input" type="email" inputMode="email" autoComplete="email" placeholder="nama@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-sm">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Semak Status
          </button>
        </form>
        {error && <div className="mt-5 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-sm font-bold text-amber-800" role="alert"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />{error}</div>}
        {order && <div className="mt-6"><OrderView order={order} /></div>}
      </div>
    </div>
  );
}
