import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { adminApi } from './adminApi.js';
import { Field, Panel, SaveButton, Toggle, inputCls, useSaver } from './ui.jsx';
import { useStore } from '../../context/StoreContext.jsx';
import { getComboPricing, formatRM } from '../../../shared/pricing.js';

export default function ComboTab({ goTo }) {
  const { reload } = useStore();
  const [combo, setCombo] = useState(null);
  const [initial, setInitial] = useState(null);
  const [products, setProducts] = useState([]);
  const [saving, run] = useSaver();

  useEffect(() => {
    Promise.all([adminApi.getSettings(), adminApi.listProducts()]).then(([s, p]) => {
      setCombo(s.combo);
      setInitial(s.combo);
      setProducts(p);
    });
  }, []);

  if (!combo) return <Panel title="Combo"><p className="text-sm text-slate-500">Memuatkan…</p></Panel>;

  const set = (k) => (v) => setCombo((c) => ({ ...c, [k]: v?.target ? v.target.value : v }));
  const pricing = getComboPricing({ ...combo, normalPrice: Number(combo.normalPrice), promoPrice: Number(combo.promoPrice) }, products);
  const games = products.filter((p) => p.kind === 'game');
  const bonuses = products.filter((p) => p.kind === 'bonus');
  const dirty = JSON.stringify(combo) !== JSON.stringify(initial);

  const toggleInclude = (id) =>
    setCombo((c) => ({ ...c, includes: c.includes.includes(id) ? c.includes.filter((x) => x !== id) : [...c.includes, id] }));
  const setAnimal = (i, k, v) => setCombo((c) => ({ ...c, animals: c.animals.map((a, j) => (j === i ? { ...a, [k]: v } : a)) }));

  const save = async (e) => {
    e.preventDefault();
    const clean = {
      ...combo,
      normalPrice: Math.round(Number(combo.normalPrice) * 100) / 100,
      promoPrice: Math.round(Number(combo.promoPrice) * 100) / 100,
      animals: combo.animals.filter((a) => a.emoji || a.name)
    };
    if (!(clean.normalPrice > 0) || (clean.promoActive && !(clean.promoPrice > 0))) {
      run(async () => { throw new Error('Harga Combo mesti lebih daripada RM0.'); });
      return;
    }
    const ok = await run(() => adminApi.saveSetting('combo', clean), 'Tetapan Combo disimpan.');
    if (ok) {
      setCombo(clean);
      setInitial(clean);
      reload();
    }
  };

  return (
    <form onSubmit={save} className="space-y-6">
      <Panel title="Pakej Combo 4 + 1" desc="Harga, promosi dan kandungan pakej." actions={<SaveButton saving={saving} dirty={dirty} />}>
        <div className="mb-6 grid gap-4 rounded-2xl bg-gradient-to-r from-brand-purple to-brand-blue p-5 text-white sm:grid-cols-4">
          <div><div className="text-[11px] font-bold uppercase text-purple-200">Harga asal</div><div className="font-display text-2xl font-extrabold line-through decoration-rose-400">{formatRM(pricing.original)}</div></div>
          <div><div className="text-[11px] font-bold uppercase text-purple-200">Harga dipaparkan</div><div className="font-display text-2xl font-extrabold text-brand-yellow">{formatRM(pricing.price)}</div></div>
          <div><div className="text-[11px] font-bold uppercase text-purple-200">Penjimatan</div><div className="font-display text-2xl font-extrabold">{formatRM(pricing.savings)}</div></div>
          <div><div className="text-[11px] font-bold uppercase text-purple-200">Kandungan</div><div className="font-display text-2xl font-extrabold">{pricing.gameCount} game • {pricing.totalLevels} lvl</div></div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-4">
            <Toggle checked={combo.active} onChange={set('active')} label="Seksyen & pembelian Combo" onText="AKTIF" offText="DISEMBUNYI" />
            <Field label="Tajuk"><input className={inputCls} value={combo.title} onChange={set('title')} /></Field>
            <Field label="Subtajuk"><input className={inputCls} value={combo.subtitle} onChange={set('subtitle')} /></Field>
            <Field label="Label"><input className={inputCls} value={combo.label} onChange={set('label')} /></Field>
          </div>
          <div className="space-y-4">
            <Field label="Harga Combo Biasa (RM)"><input className={inputCls} type="number" step="0.01" min="0" value={combo.normalPrice} onChange={set('normalPrice')} /></Field>
            <div className={`space-y-3 rounded-2xl border-2 p-4 ${combo.promoActive ? 'border-rose-300 bg-rose-50' : 'border-slate-200'}`}>
              <Toggle checked={combo.promoActive} onChange={set('promoActive')} label="Harga Promosi Pengenalan" onText="PROMOSI DIPAPARKAN" offText="TIDAK DIPAPARKAN" />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Harga Promosi (RM)"><input className={inputCls} type="number" step="0.01" min="0" value={combo.promoPrice} onChange={set('promoPrice')} /></Field>
                <Field label="Label Promosi"><input className={inputCls} value={combo.promoLabel} onChange={set('promoLabel')} /></Field>
              </div>
              <p className="text-[11px] text-slate-500">Promosi hanya dipaparkan dan dikenakan apabila suis ini AKTIF. Harga sentiasa dikira semula di server semasa checkout.</p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2 text-xs font-extrabold uppercase tracking-wide text-slate-500">Game termasuk dalam Combo</div>
          <div className="flex flex-wrap gap-2">
            {games.map((g) => (
              <button type="button" key={g.id} onClick={() => toggleInclude(g.id)} className={`rounded-xl border-2 px-3 py-2 text-sm font-bold ${combo.includes.includes(g.id) ? 'border-brand-purple bg-brand-lavender text-brand-purple' : 'border-slate-200 text-slate-500'}`}>
                {combo.includes.includes(g.id) ? '✓ ' : ''}{g.name} ({formatRM(g.price)})
              </button>
            ))}
          </div>
        </div>
      </Panel>

      <Panel title="Game Bonus Percuma" desc="Game bonus diurus sebagai produk jenis “Bonus” (nama, gambar, pautan game) di tab Produk." actions={<button type="button" onClick={() => goTo('products')} className="text-sm font-bold text-brand-purple hover:underline">Edit produk bonus →</button>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Produk Bonus">
            <select className={inputCls} value={combo.bonusProductId || ''} onChange={set('bonusProductId')}>
              <option value="">— Tiada bonus —</option>
              {bonuses.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </Field>
          <Field label="Lencana"><input className={inputCls} value={combo.bonusBadge} onChange={set('bonusBadge')} /></Field>
          <Field label="Penerangan Bonus" className="sm:col-span-2"><textarea rows={2} className={inputCls} value={combo.bonusDescription} onChange={set('bonusDescription')} /></Field>
        </div>
        <div className="mt-5">
          <div className="mb-2 text-xs font-extrabold uppercase tracking-wide text-slate-500">Haiwan dipaparkan</div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {combo.animals.map((a, i) => (
              <div key={i} className="flex gap-2">
                <input className={`${inputCls} w-16 text-center text-xl`} value={a.emoji} onChange={(e) => setAnimal(i, 'emoji', e.target.value)} aria-label="Emoji" />
                <input className={inputCls} value={a.name} onChange={(e) => setAnimal(i, 'name', e.target.value)} aria-label="Nama haiwan" />
                <button type="button" onClick={() => setCombo((c) => ({ ...c, animals: c.animals.filter((_, j) => j !== i) }))} className="rounded-xl px-2 text-rose-500 hover:bg-rose-50" aria-label="Buang"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setCombo((c) => ({ ...c, animals: [...c.animals, { emoji: '🐰', name: 'Arnab' }] }))} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-purple"><Plus className="h-4 w-4" /> Tambah Haiwan</button>
        </div>
      </Panel>
      <div className="flex justify-end"><SaveButton saving={saving} dirty={dirty}>Simpan Tetapan Combo</SaveButton></div>
    </form>
  );
}
