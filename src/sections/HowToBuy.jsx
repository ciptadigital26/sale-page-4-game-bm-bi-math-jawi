import Reveal from '../components/Reveal.jsx';
import { useStore } from '../context/StoreContext.jsx';

export default function HowToBuy() {
  const { contact } = useStore();
  const steps = [
    { n: 1, title: 'PILIH GAME', desc: 'Pilih game individu atau Pakej Combo 4 + 1 untuk penjimatan terbaik.', emoji: '🛒', color: 'from-brand-purple to-[#7C4DFF]' },
    { n: 2, title: 'BUAT PEMBAYARAN', desc: 'Isi maklumat ringkas, kemudian hantar pesanan ke WhatsApp kami untuk melengkapkan bayaran.', emoji: '💬', color: 'from-brand-blue to-cyan-500' },
    { n: 3, title: 'TERIMA AKSES', desc: contact.deliveryNote || 'Selepas pembayaran disahkan, anda menerima pautan akses game.', emoji: '🎉', color: 'from-amber-400 to-orange-500' }
  ];
  return (
    <section id="cara-pembelian" className="bg-gradient-to-b from-brand-lavender to-white py-20 lg:py-24">
      <div className="container-x">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow bg-white">Pantas & Selamat</span>
          <h2 className="section-title">3 LANGKAH MUDAH UNTUK <span className="text-gradient">MULA BERMAIN</span></h2>
        </Reveal>
        <div className="relative grid gap-6 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-16 hidden h-1 rounded-full bg-gradient-to-r from-brand-purple via-brand-blue to-amber-400 opacity-30 md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120} className="relative rounded-4xl border border-purple-100 bg-white p-8 text-center shadow-soft">
              <div className={`relative mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-[2rem] bg-gradient-to-br ${s.color} text-5xl shadow-lg`}>
                <span className="drop-shadow">{s.emoji}</span>
                <span className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-brand-yellow font-display text-lg font-extrabold text-brand-ink">{s.n}</span>
              </div>
              <div className="mb-1 text-xs font-extrabold uppercase tracking-widest text-slate-400">Langkah {s.n}</div>
              <h3 className="mb-2 font-display text-2xl font-extrabold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
