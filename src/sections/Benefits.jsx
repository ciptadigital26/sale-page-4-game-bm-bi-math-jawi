import Reveal from '../components/Reveal.jsx';

const ITEMS = [
  { icon: '🎮', title: 'Pembelajaran Interaktif', desc: 'Anak menjawab, menyusun dan meneroka — bukan sekadar membaca.', bg: 'from-purple-500 to-indigo-600' },
  { icon: '🏅', title: '30 Level Setiap Game', desc: 'Kandungan tersusun dari asas hingga cabaran yang lebih tinggi.', bg: 'from-amber-400 to-orange-500' },
  { icon: '🎨', title: 'Grafik Kartun Premium', desc: 'Warna ceria dan watak comel yang menarik perhatian anak.', bg: 'from-pink-500 to-rose-500' },
  { icon: '📱', title: 'Telefon, Tablet & Komputer', desc: 'Main di mana-mana peranti melalui pelayar web.', bg: 'from-sky-500 to-blue-600' },
  { icon: '🎒', title: 'Sesuai Darjah 1, 2 dan 3', desc: 'Direka untuk murid sekolah rendah berumur sekitar 7–9 tahun.', bg: 'from-emerald-500 to-teal-600' },
  { icon: '📈', title: 'Mengikut Tahap Kesukaran', desc: 'Tahap meningkat secara berperingkat untuk membina keyakinan.', bg: 'from-violet-500 to-fuchsia-600' }
];

export default function Benefits() {
  return (
    <section id="kelebihan" className="bg-white py-20 lg:py-24">
      <div className="container-x">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          <span className="eyebrow">Kelebihan</span>
          <h2 className="section-title mb-4">KENAPA IBU BAPA PILIH <span className="text-gradient">CIPTA DIGITAL?</span></h2>
          <p className="text-slate-600">Masa skrin anak jadi lebih bermakna — belajar sambil bermain.</p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 90} className="group rounded-4xl border border-purple-100 bg-gradient-to-b from-brand-lavender/60 to-white p-7 transition-all hover:-translate-y-1 hover:shadow-card">
              <div className={`mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${it.bg} text-3xl shadow-lg ring-4 ring-white transition-transform group-hover:-rotate-6 group-hover:scale-110`}>
                <span className="drop-shadow">{it.icon}</span>
              </div>
              <h3 className="mb-2 font-display text-xl font-extrabold">{it.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{it.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
