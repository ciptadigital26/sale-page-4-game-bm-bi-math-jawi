import { useEffect, useState } from 'react';
import { ChevronDown, Plus, Trash2, Eye, EyeOff, Link2 } from 'lucide-react';
import ProductArt from '../../components/ProductArt.jsx';
import { adminApi, slugify } from './adminApi.js';
import { Field, ImageInput, Panel, SaveButton, Toggle, inputCls, useSaver } from './ui.jsx';
import { useStore } from '../../context/StoreContext.jsx';
import { ART_OPTIONS, THEME_OPTIONS } from '../../lib/themes.js';
import { formatRM } from '../../../shared/pricing.js';

const blank = (sort) => ({
  id: '', kind: 'game', name: '', subtitle: '', price: 19.9, levels: 30, description: '', features: ['30 Level'],
  image_url: '', art: 'generic', theme: 'purple', button_text: '', demo_url: '', demo_enabled: true, active: false,
  sort_order: sort, game_url: ''
});

function ProductEditor({ initial, isNew, existingIds, onSaved, onDeleted }) {
  const { reload } = useStore();
  const [p, setP] = useState(initial);
  const [saving, run] = useSaver();
  const [errors, setErrors] = useState({});
  const set = (k) => (v) => setP((x) => ({ ...x, [k]: v?.target ? (v.target.type === 'number' ? v.target.value : v.target.value) : v }));
  const dirty = JSON.stringify(p) !== JSON.stringify(initial);

  const save = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!p.name.trim()) errs.name = 'Nama diperlukan.';
    const price = Number(p.price);
    if (!Number.isFinite(price) || price < 0) errs.price = 'Harga tidak sah.';
    if (p.kind === 'game' && price <= 0) errs.price = 'Harga game mesti lebih daripada RM0.';
    if (p.game_url && !/^https?:\/\//i.test(p.game_url)) errs.game_url = 'Mesti bermula dengan https://';
    if (p.demo_url && !/^https?:\/\//i.test(p.demo_url)) errs.demo_url = 'Mesti bermula dengan https://';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    let id = p.id;
    if (isNew) {
      id = slugify(p.name);
      let n = 2;
      while (existingIds.includes(id)) id = `${slugify(p.name)}-${n++}`;
    }
    const clean = {
      ...p,
      id,
      name: p.name.trim(),
      price: Math.round(price * 100) / 100,
      levels: parseInt(p.levels, 10) || 0,
      sort_order: parseInt(p.sort_order, 10) || 0,
      features: (Array.isArray(p.features) ? p.features : String(p.features).split('\n')).map((f) => f.trim()).filter(Boolean)
    };
    const ok = await run(() => adminApi.saveProduct(clean), isNew ? 'Produk baharu ditambah.' : 'Produk dikemas kini.');
    if (ok) {
      setP(clean);
      await reload();
      onSaved(clean);
    }
  };

  const remove = async () => {
    if (!window.confirm(`Padam produk "${p.name}" secara kekal? Pesanan lama tidak terjejas. Pertimbangkan untuk "Nyahaktif" sahaja.`)) return;
    const ok = await run(() => adminApi.deleteProduct(p.id), 'Produk dipadam.');
    if (ok) {
      await reload();
      onDeleted(p.id);
    }
  };

  return (
    <form onSubmit={save} className="grid gap-5 border-t border-slate-100 pt-5 lg:grid-cols-3">
      <div className="space-y-3">
        <ProductArt art={p.art} imageUrl={p.image_url} name={p.name} className="h-56" />
        <Field label="Gambar Produk (URL / muat naik)" hint="Disyorkan nisbah 4:3, kurang 300KB.">
          <ImageInput value={p.image_url} onChange={set('image_url')} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Ilustrasi Lalai">
            <select className={inputCls} value={p.art} onChange={set('art')}>{ART_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
          </Field>
          <Field label="Tema Warna">
            <select className={inputCls} value={p.theme} onChange={set('theme')}>{THEME_OPTIONS.map((t) => <option key={t}>{t}</option>)}</select>
          </Field>
        </div>
      </div>

      <div className="space-y-3 lg:col-span-2">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Nama Produk *"><input className={inputCls} value={p.name} onChange={set('name')} />{errors.name && <span className="text-xs font-bold text-rose-600">{errors.name}</span>}</Field>
          <Field label="Subtajuk"><input className={inputCls} value={p.subtitle} onChange={set('subtitle')} /></Field>
          <Field label="Harga (RM) *">
            <input className={inputCls} type="number" step="0.01" min="0" value={p.price} onChange={set('price')} />
            {errors.price && <span className="text-xs font-bold text-rose-600">{errors.price}</span>}
          </Field>
          <Field label="Jumlah Level"><input className={inputCls} type="number" min="0" value={p.levels} onChange={set('levels')} /></Field>
        </div>
        <Field label="Penerangan"><textarea rows={3} className={inputCls} value={p.description} onChange={set('description')} /></Field>
        <Field label="Ciri-ciri (satu baris setiap ciri)">
          <textarea rows={4} className={inputCls} value={Array.isArray(p.features) ? p.features.join('\n') : p.features} onChange={(e) => set('features')(e.target.value.split('\n'))} />
        </Field>
        <div className="rounded-2xl border-2 border-dashed border-brand-purple/30 bg-brand-lavender/40 p-3">
          <Field label="🔒 Pautan Game Penuh (rahsia)" hint="Hanya dipaparkan kepada pembeli selepas pembayaran disahkan. Tidak boleh dilihat oleh orang awam.">
            <input className={inputCls} placeholder="https://play.domain-anda.my/game/…" value={p.game_url} onChange={set('game_url')} />
            {errors.game_url && <span className="text-xs font-bold text-rose-600">{errors.game_url}</span>}
          </Field>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Pautan Demo (opsyenal)" hint="Kosongkan untuk guna demo Level 1 terbina dalam (BM/BI/MT/Jawi).">
            <input className={inputCls} placeholder="https://…" value={p.demo_url} onChange={set('demo_url')} />
            {errors.demo_url && <span className="text-xs font-bold text-rose-600">{errors.demo_url}</span>}
          </Field>
          <Field label="Teks Butang Beli"><input className={inputCls} placeholder={`BELI GAME ${(p.name || '').toUpperCase()}`} value={p.button_text} onChange={set('button_text')} /></Field>
          <Field label="Jenis">
            <select className={inputCls} value={p.kind} onChange={set('kind')}>
              <option value="game">Game (dijual)</option>
              <option value="bonus">Bonus (tidak dijual berasingan)</option>
            </select>
          </Field>
          <Field label="Susunan"><input className={inputCls} type="number" value={p.sort_order} onChange={set('sort_order')} /></Field>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap gap-6">
            <Toggle checked={p.active} onChange={set('active')} label="Paparkan di laman" />
            {p.kind === 'game' && <Toggle checked={p.demo_enabled} onChange={set('demo_enabled')} label="Butang Demo" onText="DIPAPARKAN" offText="DISEMBUNYI" />}
          </div>
          <div className="flex gap-2">
            {!isNew && <button type="button" onClick={remove} className="inline-flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm font-bold text-rose-600 hover:bg-rose-50"><Trash2 className="h-4 w-4" /> Padam</button>}
            <SaveButton saving={saving} dirty={dirty || isNew}>{isNew ? 'Tambah Produk' : 'Simpan'}</SaveButton>
          </div>
        </div>
      </div>
    </form>
  );
}

export default function ProductsTab() {
  const [list, setList] = useState(null);
  const [open, setOpen] = useState(null);
  const [error, setError] = useState(null);

  const load = () => adminApi.listProducts().then(setList).catch((e) => setError(e.message));
  useEffect(() => {
    load();
  }, []);

  if (error) return <Panel title="Produk"><p className="text-sm font-bold text-rose-600">{error}</p></Panel>;
  if (!list) return <Panel title="Produk"><p className="text-sm text-slate-500">Memuatkan…</p></Panel>;

  const ids = list.map((p) => p.id);
  return (
    <Panel
      title="Produk & Harga"
      desc="Edit nama, harga, gambar, penerangan, pautan game dan status produk. Perubahan terus dipaparkan di laman."
      actions={<button onClick={() => setOpen('new')} className="inline-flex items-center gap-1.5 rounded-xl bg-brand-blue px-4 py-2.5 text-sm font-extrabold text-white"><Plus className="h-4 w-4" /> Produk Baharu</button>}
    >
      <div className="space-y-3">
        {open === 'new' && (
          <div className="rounded-2xl border-2 border-brand-blue/40 bg-blue-50/30 p-4">
            <div className="font-extrabold">Produk Baharu</div>
            <ProductEditor initial={blank(list.length + 1)} isNew existingIds={ids} onSaved={() => { setOpen(null); load(); }} onDeleted={() => {}} />
          </div>
        )}
        {list.map((p) => (
          <div key={p.id} className="rounded-2xl border border-slate-200 p-4">
            <button onClick={() => setOpen(open === p.id ? null : p.id)} className="flex w-full items-center justify-between gap-3 text-left">
              <div className="flex min-w-0 items-center gap-3">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${p.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>
                  {p.active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-extrabold">
                    {p.name}
                    {p.kind === 'bonus' && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] text-amber-800">BONUS COMBO</span>}
                    {!p.game_url && <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] text-rose-700"><Link2 className="h-3 w-3" /> Tiada pautan game</span>}
                  </div>
                  <div className="text-xs text-slate-500">{p.kind === 'bonus' ? 'Percuma dengan Combo' : formatRM(p.price)} • {p.levels} Level • {p.active ? 'Aktif' : 'Disembunyi'}</div>
                </div>
              </div>
              <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${open === p.id ? 'rotate-180' : ''}`} />
            </button>
            {open === p.id && (
              <ProductEditor
                key={p.id}
                initial={p}
                existingIds={ids}
                onSaved={(np) => setList((l) => l.map((x) => (x.id === np.id ? np : x)))}
                onDeleted={(id) => { setOpen(null); setList((l) => l.filter((x) => x.id !== id)); }}
              />
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}
