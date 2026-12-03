import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from './adminApi.js';
import { Field, Panel, SaveButton, inputCls, useSaver } from './ui.jsx';
import { useStore } from '../../context/StoreContext.jsx';

const PAGE_LABELS = { tentang: 'Tentang Kami', privasi: 'Polisi Privasi', terma: 'Terma & Syarat', refund: 'Polisi Refund' };

export default function SettingsTab({ mode }) {
  const { reload } = useStore();
  const [contact, setContact] = useState(null);
  const [pages, setPages] = useState(null);
  const [init, setInit] = useState({});
  const [saving, run] = useSaver();
  const [page, setPage] = useState('privasi');
  const [err, setErr] = useState(null);

  useEffect(() => {
    adminApi.getSettings().then((s) => {
      setContact(s.contact);
      setPages(s.pages);
      setInit({ contact: JSON.stringify(s.contact), pages: JSON.stringify(s.pages) });
    });
  }, []);
  if (!contact) return <Panel title="Tetapan"><p className="text-sm text-slate-500">Memuatkan…</p></Panel>;

  const setC = (k) => (e) => setContact((c) => ({ ...c, [k]: e.target.value }));

  const saveContact = async (e) => {
    e.preventDefault();
    const wa = contact.whatsapp.replace(/\D/g, '');
    if (wa && !/^60\d{8,10}$/.test(wa)) return setErr('Nombor WhatsApp mesti dalam format antarabangsa, cth: 60123456789');
    for (const k of ['facebook', 'tiktok', 'telegram']) {
      if (contact[k] && !/^https?:\/\//i.test(contact[k])) return setErr(`Pautan ${k} mesti bermula dengan https://`);
    }
    setErr(null);
    const clean = { ...contact, whatsapp: wa };
    const ok = await run(() => adminApi.saveSetting('contact', clean), 'Maklumat hubungan disimpan.');
    if (ok) {
      setContact(clean);
      setInit((i) => ({ ...i, contact: JSON.stringify(clean) }));
      reload();
    }
  };

  const savePages = async (e) => {
    e.preventDefault();
    const ok = await run(() => adminApi.saveSetting('pages', pages), 'Halaman disimpan.');
    if (ok) {
      setInit((i) => ({ ...i, pages: JSON.stringify(pages) }));
      reload();
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={saveContact}>
        <Panel title="Maklumat Hubungan & Media Sosial" desc="Media sosial yang dikosongkan tidak akan dipaparkan." actions={<SaveButton saving={saving} dirty={JSON.stringify(contact) !== init.contact} />}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nombor WhatsApp" hint="Format antarabangsa tanpa +, cth: 60123456789"><input className={inputCls} inputMode="tel" value={contact.whatsapp} onChange={setC('whatsapp')} /></Field>
            <Field label="E-mel Sokongan"><input className={inputCls} type="email" value={contact.email} onChange={setC('email')} /></Field>
            <Field label="Facebook (URL)"><input className={inputCls} value={contact.facebook} onChange={setC('facebook')} placeholder="https://facebook.com/…" /></Field>
            <Field label="TikTok (URL)"><input className={inputCls} value={contact.tiktok} onChange={setC('tiktok')} placeholder="https://tiktok.com/@…" /></Field>
            <Field label="Telegram (URL)"><input className={inputCls} value={contact.telegram} onChange={setC('telegram')} placeholder="https://t.me/…" /></Field>
            <Field label="Waktu Sokongan"><input className={inputCls} value={contact.supportHours} onChange={setC('supportHours')} placeholder="cth: Isnin–Jumaat, 9 pagi – 6 petang" /></Field>
            <Field label="Nota Penghantaran Akses (Langkah 3)" className="sm:col-span-2"><textarea rows={2} className={inputCls} value={contact.deliveryNote} onChange={setC('deliveryNote')} /></Field>
          </div>
          {err && <p className="mt-3 text-sm font-bold text-rose-600">{err}</p>}
        </Panel>
      </form>

      <form onSubmit={savePages}>
        <Panel title="Halaman Maklumat & Polisi" desc="Pisahkan perenggan dengan baris kosong. Buang perkataan “DRAF” selepas disemak." actions={<SaveButton saving={saving} dirty={JSON.stringify(pages) !== init.pages} />}>
          <div className="mb-4 flex flex-wrap gap-2">
            {Object.keys(pages).map((k) => (
              <button type="button" key={k} onClick={() => setPage(k)} className={`rounded-xl px-3 py-2 text-sm font-bold ${page === k ? 'bg-brand-purple text-white' : 'bg-slate-100'}`}>
                {PAGE_LABELS[k] || k} {String(pages[k].body).includes('DRAF') && '⚠️'}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            <Field label="Tajuk"><input className={inputCls} value={pages[page].title} onChange={(e) => setPages((p) => ({ ...p, [page]: { ...p[page], title: e.target.value } }))} /></Field>
            <Field label="Kandungan"><textarea rows={12} className={inputCls} value={pages[page].body} onChange={(e) => setPages((p) => ({ ...p, [page]: { ...p[page], body: e.target.value } }))} /></Field>
            <Link to={`/halaman/${page}`} className="text-xs font-bold text-brand-purple hover:underline">Lihat halaman →</Link>
          </div>
        </Panel>
      </form>

      {mode === 'preview' && (
        <Panel title="Set Semula Pratonton">
          <button onClick={() => { if (window.confirm('Set semula semua data pratonton?')) { adminApi.reset(); window.location.reload(); } }} className="rounded-xl bg-rose-100 px-4 py-2.5 text-sm font-bold text-rose-700">Set Semula Data Pratonton</button>
        </Panel>
      )}
    </div>
  );
}
