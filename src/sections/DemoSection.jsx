import { Play, ExternalLink } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { demoInfo } from '../components/DemoModal.jsx';
import { useStore } from '../context/StoreContext.jsx';

const EMOJI = { bm: '📚', bi: '🚀', mt: '🧮', jw: '🌙', manjali: '🦁' };
const DESC = {
  'bahasa-melayu': 'Cabaran ejaan, kosa kata & tatabahasa.',
  'bahasa-inggeris': 'Vocabulary, spelling & simple sentences.',
  matematik: 'Tambah, tolak, darab & masalah harian.',
  jawi: 'Kenali huruf & baca perkataan Jawi.'
};

export default function DemoSection({ onDemo }) {
  const { games } = useStore();
  const demos = games.map((p) => ({ p, d: demoInfo(p) })).filter((x) => x.d.available);
  if (demos.length === 0) return null;

  return (
    <section id="demo-percuma" className="relative overflow-hidden bg-brand-lavender/70 py-20 lg:py-24">
      <div className="container-x">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow bg-white">🎮 Demo Percuma • Terus di Pelayar</span>
          <h2 className="section-title mb-3">CUBA DAHULU, <span className="text-gradient">BARU BELI!</span></h2>
          <p className="text-slate-600">Biar anak anda cuba Level 1 sekarang — tiada pendaftaran diperlukan.</p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {demos.map(({ p, d }, i) => (
            <Reveal key={p.id} delay={i * 80} className="group flex flex-col justify-between rounded-4xl border-2 border-white bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-brand-purple/30 hover:shadow-card">
              <div>
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-lavender to-white text-4xl shadow-inner transition-transform group-hover:rotate-6 group-hover:scale-110">
                  {EMOJI[p.art] || '🎮'}
                </div>
                <span className="chip mb-2 bg-amber-100 text-amber-800">LEVEL 1 PERCUMA</span>
                <h3 className="mb-1 font-display text-xl font-extrabold">Demo {p.name}</h3>
                <p className="mb-6 text-sm text-slate-600">{DESC[p.id] || p.subtitle}</p>
              </div>
              {d.external ? (
                <a href={d.url} target="_blank" rel="noreferrer" className="btn-primary w-full py-3 text-sm">
                  <ExternalLink className="h-4 w-4" /> MAIN DEMO SEKARANG
                </a>
              ) : (
                <button onClick={() => onDemo(p.id)} className="btn-primary w-full py-3 text-sm">
                  <Play className="h-4 w-4 fill-white" /> MAIN DEMO SEKARANG
                </button>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
