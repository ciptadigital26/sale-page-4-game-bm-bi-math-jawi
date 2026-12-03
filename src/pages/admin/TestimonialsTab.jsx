import { useEffect, useState } from 'react';
import { Star, Trash2 } from 'lucide-react';
import { adminApi, newId } from './adminApi.js';
import { Field, ImageInput, Panel, SaveButton, Toggle, inputCls, useSaver } from './ui.jsx';
import { useStore } from '../../context/StoreContext.jsx';
import { assetUrl } from '../../lib/assets.js';

const empty = () => ({ id: '', name: '', role: '', rating: 5, review: '', image_url: '', consent: false, active: true, sort_order: 0 });

export default function TestimonialsTab() {
  const { reload } = useStore();
  const [list, setList] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, run] = useSaver();
  const [err, setErr] = useState(null);

  const load = () => adminApi.listTestimonials().then(setList);
  useEffect(() => {
    load();
  }, []);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.review.trim()) return setErr('Nama dan ulasan diperlukan.');
    if (!form.consent) return setErr('Testimoni hanya boleh disiarkan dengan kebenaran pelanggan.');
    setErr(null);
    const t = { ...form, id: form.id || newId(), name: form.name.trim(), review: form.review.trim(), rating: Number(form.rating), sort_order: form.sort_order || (list?.length || 0) + 1 };
    const ok = await run(() => adminApi.saveTestimonial(t), form.id ? 'Testimoni dikemas kini.' : 'Testimoni ditambah.');
    if (ok) {
      setForm(empty());
      load();
      reload();
    }
  };

  const toggle = async (t) => {
    const ok = await run(() => adminApi.saveTestimonial({ ...t, active: !t.active }), t.active ? 'Testimoni disembunyikan.' : 'Testimoni dipaparkan.');
    if (ok) { load(); reload(); }
  };
  const remove = async (t) => {
    if (!window.confirm(`Padam testimoni daripada ${t.name}?`)) return;
    const ok = await run(() => adminApi.deleteTestimonial(t.id), 'Testimoni dipadam.');
    if (ok) { load(); reload(); }
  };

  return (
    <div className="space-y-6">
      <Panel title={form.id ? 'Edit Testimoni' : 'Tambah Testimoni Sebenar'} desc="Hanya siarkan ulasan sebenar dengan kebenaran pelanggan. Jangan ubah maksud ulasan.">
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Nama Pelanggan *"><input className={inputCls} value={form.name} onChange={set('name')} placeholder="cth: Puan Aminah" /></Field>
          <Field label="Peranan"><input className={inputCls} value={form.role} onChange={set('role')} placeholder="cth: Ibu murid Darjah 2" /></Field>
          <Field label="Penilaian">
            <div className="flex gap-1 py-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button type="button" key={n} onClick={() => set('rating')(n)} aria-label={`${n} bintang`}><Star className={`h-7 w-7 ${n <= form.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} /></button>
              ))}
            </div>
          </Field>
          <Field label="Gambar / Tangkapan Skrin (opsyenal)"><ImageInput value={form.image_url} onChange={set('image_url')} /></Field>
          <Field label="Ulasan *" className="sm:col-span-2"><textarea rows={3} className={inputCls} value={form.review} onChange={set('review')} /></Field>
          <label className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm sm:col-span-2">
            <input type="checkbox" checked={form.consent} onChange={(e) => set('consent')(e.target.checked)} className="mt-0.5 h-5 w-5 accent-brand-purple" />
            <span><strong>Saya mengesahkan</strong> ulasan ini adalah sebenar dan pelanggan telah memberi kebenaran untuk nama/gambar mereka dipaparkan.</span>
          </label>
          {err && <p className="text-sm font-bold text-rose-600 sm:col-span-2">{err}</p>}
          <div className="flex gap-2 sm:col-span-2">
            <SaveButton saving={saving}>{form.id ? 'Simpan Perubahan' : 'Siarkan Testimoni'}</SaveButton>
            {form.id && <button type="button" onClick={() => setForm(empty())} className="rounded-xl bg-slate-100 px-4 text-sm font-bold">Batal</button>}
          </div>
        </form>
      </Panel>

      <Panel title={`Testimoni (${list?.length ?? 0})`} desc="Jika tiada testimoni aktif, laman memaparkan ruang placeholder yang jelas.">
        {!list ? <p className="text-sm text-slate-500">Memuatkan…</p> : list.length === 0 ? <p className="text-sm text-slate-500">Belum ada testimoni.</p> : (
          <div className="space-y-3">
            {list.map((t) => (
              <div key={t.id} className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 p-4">
                <div className="flex min-w-0 gap-3">
                  {t.image_url && <img src={assetUrl(t.image_url)} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" />}
                  <div className="min-w-0">
                    <div className="font-extrabold">{t.name} <span className="font-normal text-slate-400">{t.role}</span></div>
                    <div className="text-xs text-amber-500">{'★'.repeat(t.rating)}</div>
                    <p className="line-clamp-2 text-sm text-slate-600">“{t.review}”</p>
                    {!t.consent && <p className="text-xs font-bold text-rose-600">Tiada kebenaran — tidak dipaparkan</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Toggle checked={t.active} onChange={() => toggle(t)} onText="DIPAPARKAN" offText="DISEMBUNYI" />
                  <button onClick={() => setForm(t)} className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold">Edit</button>
                  <button onClick={() => remove(t)} className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50" aria-label="Padam"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
