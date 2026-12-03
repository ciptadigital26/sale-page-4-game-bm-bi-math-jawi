import { useRef, useState } from 'react';
import { Loader2, Save, Upload } from 'lucide-react';
import { adminApi } from './adminApi.js';
import { useToast } from '../../context/ToastContext.jsx';

export function Field({ label, hint, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-xs font-extrabold uppercase tracking-wide text-slate-500">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-slate-400">{hint}</span>}
    </label>
  );
}

export const inputCls = 'w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-brand-purple focus:outline-none focus:ring-4 focus:ring-brand-purple/10';

export function Toggle({ checked, onChange, label, onText = 'AKTIF', offText = 'TIDAK AKTIF' }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex items-center gap-3 text-left">
      <span className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? 'bg-emerald-500' : 'bg-slate-300'}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? 'left-6' : 'left-1'}`} />
      </span>
      <span>
        {label && <span className="block text-sm font-bold">{label}</span>}
        <span className={`text-[11px] font-extrabold ${checked ? 'text-emerald-600' : 'text-slate-400'}`}>{checked ? onText : offText}</span>
      </span>
    </button>
  );
}

export function SaveButton({ saving, dirty = true, children = 'Simpan', ...rest }) {
  return (
    <button type="submit" disabled={saving || !dirty} className="inline-flex items-center gap-2 rounded-xl bg-brand-purple px-4 py-2.5 text-sm font-extrabold text-white shadow hover:bg-brand-purple-dark disabled:opacity-50" {...rest}>
      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} {children}
    </button>
  );
}

export function Panel({ title, desc, actions, children }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {(title || actions) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="font-display text-xl font-extrabold">{title}</h2>}
            {desc && <p className="text-sm text-slate-500">{desc}</p>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

/** Input URL gambar + butang muat naik ke Supabase Storage. */
export function ImageInput({ value, onChange }) {
  const toast = useToast();
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const upload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    try {
      onChange(await adminApi.uploadImage(file));
      toast('Gambar dimuat naik. Tekan Simpan untuk mengesahkan.');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="flex gap-2">
      <input className={inputCls} placeholder="https://… (kosongkan untuk ilustrasi lalai)" value={value || ''} onChange={(e) => onChange(e.target.value)} />
      <input ref={ref} type="file" accept="image/*" className="hidden" onChange={upload} />
      <button type="button" onClick={() => ref.current?.click()} disabled={busy} className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-100 px-3 text-xs font-bold hover:bg-slate-200">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} Muat Naik
      </button>
    </div>
  );
}

/** Hook ringkas untuk operasi simpan dengan toast. */
export function useSaver() {
  const toast = useToast();
  const [saving, setSaving] = useState(false);
  const run = async (fn, okMsg = 'Perubahan disimpan.') => {
    setSaving(true);
    try {
      await fn();
      if (okMsg) toast(okMsg);
      return true;
    } catch (err) {
      toast(err.message || 'Gagal menyimpan.', 'error');
      return false;
    } finally {
      setSaving(false);
    }
  };
  return [saving, run];
}
