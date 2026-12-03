import { useEffect, useMemo, useState } from 'react';
import { Download, RefreshCw, Search, Send, CheckCircle2, XCircle, Loader2, MessageCircle } from 'lucide-react';
import { adminApi } from './adminApi.js';
import { Panel, inputCls } from './ui.jsx';
import { StatusChip } from '../../components/OrderView.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { formatRM, normalizePhone } from '../../../shared/pricing.js';
import { whatsappLink } from '../../lib/contact.js';

const DELIVERY = {
  SENT: 'E-mel dihantar',
  NOT_SENT: '—',
  FAILED: 'E-mel gagal',
  EMAIL_NOT_CONFIGURED: 'E-mel belum dikonfigurasi'
};

const fmtDate = (d) => (d ? new Date(d).toLocaleString('ms-MY', { dateStyle: 'medium', timeStyle: 'short' }) : '—');

function toCSV(rows) {
  const head = ['Rujukan', 'Tarikh', 'Nama', 'E-mel', 'Telefon', 'Produk', 'Jumlah (RM)', 'Status', 'Dibayar Pada', 'Catatan Bayaran', 'Penghantaran'];
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = rows.map((o) =>
    [o.ref, o.created_at, o.customer_name, o.email, o.phone, (o.items || []).map((i) => i.name).join(' + '), Number(o.total).toFixed(2), o.status, o.paid_at || '', o.payment_note || '', o.delivery_status].map(esc).join(',')
  );
  return [head.map(esc).join(','), ...lines].join('\n');
}

export default function OrdersTab({ mode }) {
  const toast = useToast();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState(null);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('ALL');
  const [busy, setBusy] = useState(null);

  const load = () => {
    setError(null);
    adminApi.listOrders().then(setOrders).catch((e) => setError(e.message));
  };
  useEffect(load, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (orders || []).filter(
      (o) =>
        (status === 'ALL' || o.status === status) &&
        (!s || [o.ref, o.customer_name, o.email, o.phone].some((v) => String(v).toLowerCase().includes(s)))
    );
  }, [orders, q, status]);

  const act = async (o, action) => {
    let note;
    if (action === 'mark_paid') {
      note = window.prompt(
        `Sahkan bayaran ${formatRM(o.total)} untuk ${o.ref}?\n\nPastikan wang telah DITERIMA dalam akaun (bukan sekadar tangkap layar). Akses game akan dihantar kepada pembeli.\n\nCatatan (pilihan, cth. "DuitNow 12/3 Maybank"):`,
        ''
      );
      if (note === null) return;
    }
    if (action === 'cancel' && !window.confirm(`Batalkan pesanan ${o.ref}?`)) return;
    setBusy(`${o.id}-${action}`);
    try {
      const res = await adminApi.orderAction(o.id, action, note);
      toast(res.message || 'Selesai.');
      load();
    } catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(null);
    }
  };

  const exportCSV = () => {
    const blob = new Blob(['﻿' + toCSV(filtered)], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `pesanan-cipta-digital-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  if (mode === 'preview') {
    return (
      <Panel title="Pesanan & Status Pembayaran">
        <p className="text-sm text-slate-600">Senarai pesanan memerlukan Supabase. Dalam mod pratonton, pesanan hanya diterima melalui mesej WhatsApp (tidak direkod di sini).</p>
      </Panel>
    );
  }

  return (
    <Panel
      title="Pesanan & Status Pembayaran"
      desc="Pembeli membayar melalui WhatsApp. Tekan “Tandakan Dibayar” HANYA selepas wang disahkan masuk ke akaun — akses game akan dihantar secara automatik."
      actions={
        <div className="flex gap-2">
          <button onClick={load} className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-sm font-bold hover:bg-slate-200"><RefreshCw className="h-4 w-4" /> Muat Semula</button>
          <button onClick={exportCSV} disabled={!filtered.length} className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-sm font-bold hover:bg-slate-200 disabled:opacity-50"><Download className="h-4 w-4" /> CSV</button>
        </div>
      }
    >
      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input className={`${inputCls} pl-9`} placeholder="Cari rujukan, nama, e-mel, telefon…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className={`${inputCls} sm:w-48`} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="ALL">Semua status</option>
          <option value="PAID">Dibayar</option>
          <option value="PENDING">Menunggu bayaran</option>
          <option value="FAILED">Gagal</option>
          <option value="CANCELLED">Dibatalkan</option>
        </select>
      </div>

      {error && <p className="text-sm font-bold text-rose-600">{error}</p>}
      {!orders && !error && <p className="text-sm text-slate-500">Memuatkan…</p>}
      {orders && filtered.length === 0 && <p className="py-8 text-center text-sm text-slate-500">Tiada pesanan ditemui.</p>}

      <div className="space-y-3">
        {filtered.map((o) => (
          <div key={o.id} className="rounded-2xl border border-slate-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-extrabold text-brand-purple">{o.ref}</span>
                  <StatusChip status={o.status} />
                </div>
                <div className="mt-1 text-sm font-bold">{o.customer_name}</div>
                <div className="text-xs text-slate-500">{o.email} • {o.phone}</div>
              </div>
              <div className="text-right">
                <div className="font-display text-2xl font-extrabold">{formatRM(o.total)}</div>
                <div className="text-[11px] text-slate-400">{fmtDate(o.created_at)}</div>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs">
              <div className="space-y-0.5 text-slate-600">
                <div><strong>Produk:</strong> {(o.items || []).map((i) => i.name).join(' + ')}</div>
                {o.status === 'PAID' && <div><strong>Dibayar:</strong> {fmtDate(o.paid_at)} {o.payment_note && `• ${o.payment_note}`} • <strong>Akses:</strong> {DELIVERY[o.delivery_status] || o.delivery_status}</div>}
              </div>
              <div className="flex flex-wrap gap-2">
                <a href={whatsappLink(`6${normalizePhone(o.phone)}`, `Salam ${o.customer_name}, terima kasih atas pesanan ${o.ref} (${formatRM(o.total)}) di Cipta Digital.`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 font-bold text-emerald-700 hover:bg-emerald-100">
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Pembeli
                </a>
                {o.status === 'PENDING' && (
                  <>
                    <button onClick={() => act(o, 'mark_paid')} disabled={Boolean(busy)} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-bold text-white hover:bg-emerald-700">
                      {busy === `${o.id}-mark_paid` ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />} Tandakan Dibayar
                    </button>
                    <button onClick={() => act(o, 'cancel')} disabled={Boolean(busy)} className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 font-bold text-slate-600 hover:bg-slate-200">
                      {busy === `${o.id}-cancel` ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <XCircle className="h-3.5 w-3.5" />} Batal
                    </button>
                  </>
                )}
                {o.status === 'PAID' && (
                  <button onClick={() => act(o, 'resend')} disabled={Boolean(busy)} className="inline-flex items-center gap-1 rounded-lg bg-brand-lavender px-3 py-1.5 font-bold text-brand-purple hover:bg-purple-200">
                    {busy === `${o.id}-resend` ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />} Hantar Semula Akses
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
