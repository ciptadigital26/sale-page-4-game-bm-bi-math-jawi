import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { adminApi, newId } from './adminApi.js';
import { Panel, SaveButton, Toggle, inputCls, useSaver } from './ui.jsx';
import { useStore } from '../../context/StoreContext.jsx';

export default function FaqTab() {
  const { reload } = useStore();
  const [faqs, setFaqs] = useState(null);
  const [initial, setInitial] = useState('');
  const [saving, run] = useSaver();

  useEffect(() => {
    adminApi.listFaqs().then((f) => {
      setFaqs(f);
      setInitial(JSON.stringify(f));
    });
  }, []);
  if (!faqs) return <Panel title="FAQ"><p className="text-sm text-slate-500">Memuatkan…</p></Panel>;

  const update = (id, patch) => setFaqs((l) => l.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  const move = (i, d) =>
    setFaqs((l) => {
      const n = [...l];
      [n[i], n[i + d]] = [n[i + d], n[i]];
      return n.map((f, k) => ({ ...f, sort_order: k + 1 }));
    });
  const remove = async (f) => {
    if (!window.confirm(`Padam soalan "${f.question}"?`)) return;
    const persisted = JSON.parse(initial).some((x) => x.id === f.id);
    if (persisted) {
      const ok = await run(() => adminApi.deleteFaq(f.id), 'Soalan dipadam.');
      if (!ok) return;
      reload();
    }
    const next = faqs.filter((x) => x.id !== f.id);
    setFaqs(next);
    if (persisted) setInitial(JSON.stringify(JSON.parse(initial).filter((x) => x.id !== f.id)));
  };
  const saveAll = async (e) => {
    e.preventDefault();
    const clean = faqs.filter((f) => f.question.trim() && f.answer.trim()).map((f, i) => ({ ...f, sort_order: i + 1 }));
    const ok = await run(async () => {
      for (const f of clean) await adminApi.saveFaq(f);
    }, 'FAQ disimpan.');
    if (ok) {
      setFaqs(clean);
      setInitial(JSON.stringify(clean));
      reload();
    }
  };
  const dirty = JSON.stringify(faqs) !== initial;

  return (
    <form onSubmit={saveAll}>
      <Panel
        title="Soalan Lazim (FAQ)"
        desc="Soalan bertanda “PERLU DISEMAK” mengandungi jawapan sementara — kemas kini dengan maklumat yang telah disahkan."
        actions={<SaveButton saving={saving} dirty={dirty}>Simpan Semua</SaveButton>}
      >
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.id} className={`rounded-2xl border p-4 ${f.needs_review ? 'border-amber-300 bg-amber-50/50' : 'border-slate-200'}`}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-slate-400">#{i + 1} {f.needs_review && <span className="ml-1 rounded-full bg-amber-200 px-2 py-0.5 text-amber-900">PERLU DISEMAK</span>}</span>
                <div className="flex items-center gap-1">
                  <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className="rounded-lg p-1.5 hover:bg-slate-100 disabled:opacity-30" aria-label="Naik"><ArrowUp className="h-4 w-4" /></button>
                  <button type="button" disabled={i === faqs.length - 1} onClick={() => move(i, 1)} className="rounded-lg p-1.5 hover:bg-slate-100 disabled:opacity-30" aria-label="Turun"><ArrowDown className="h-4 w-4" /></button>
                  <button type="button" onClick={() => remove(f)} className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50" aria-label="Padam"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              <input className={`${inputCls} mb-2 font-bold`} placeholder="Soalan" value={f.question} onChange={(e) => update(f.id, { question: e.target.value })} />
              <textarea rows={3} className={inputCls} placeholder="Jawapan" value={f.answer} onChange={(e) => update(f.id, { answer: e.target.value })} />
              <div className="mt-3 flex flex-wrap gap-6">
                <Toggle checked={f.active} onChange={(v) => update(f.id, { active: v })} label="Paparkan" onText="DIPAPARKAN" offText="DISEMBUNYI" />
                <Toggle checked={!f.needs_review} onChange={(v) => update(f.id, { needs_review: !v })} label="Jawapan disahkan" onText="DISAHKAN" offText="PERLU DISEMAK" />
              </div>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => setFaqs((l) => [...l, { id: newId(), question: '', answer: '', needs_review: false, active: true, sort_order: l.length + 1 }])} className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-bold hover:bg-slate-200">
          <Plus className="h-4 w-4" /> Tambah Soalan
        </button>
      </Panel>
    </form>
  );
}
