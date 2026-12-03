import { useState } from 'react';
import { Star, MessageSquareQuote } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import Modal from '../components/Modal.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { assetUrl } from '../lib/assets.js';

/** Tangkapan skrin tinggi dipotong dari atas; tangkapan skrin lebar dipaparkan penuh. */
function ShotImage({ src, alt }) {
  const [wide, setWide] = useState(false);
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={(e) => setWide(e.currentTarget.naturalWidth > e.currentTarget.naturalHeight * 0.9)}
      className={`h-64 w-full bg-slate-900 object-top transition-transform duration-300 hover:scale-[1.03] ${wide ? 'object-contain' : 'object-cover'}`}
    />
  );
}

export default function Testimonials() {
  const { testimonials } = useStore();
  const [zoom, setZoom] = useState(null);

  return (
    <section id="testimoni" className="bg-white py-20 lg:py-24">
      <div className="container-x">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">Maklum Balas Pelanggan</span>
          <h2 className="section-title">PENGALAMAN <span className="text-gradient">IBU BAPA & GURU</span></h2>
          {testimonials.length > 0 && (
            <p className="mt-3 text-sm text-slate-500">📱 Tangkapan skrin sebenar daripada pelanggan Cipta Digital. Nama & gambar profil disembunyikan untuk privasi. Tekan gambar untuk lihat penuh.</p>
          )}
        </Reveal>

        {testimonials.length === 0 ? (
          <Reveal className="mx-auto max-w-2xl rounded-4xl border-2 border-dashed border-purple-200 bg-brand-lavender/50 p-8 text-center sm:p-10">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
              <MessageSquareQuote className="h-7 w-7 text-brand-purple" />
            </div>
            <h3 className="mb-2 font-display text-xl font-extrabold">Testimoni akan dikongsi tidak lama lagi</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Kami hanya memaparkan ulasan sebenar daripada ibu bapa, guru dan pusat pendidikan yang telah menggunakan produk kami — dengan kebenaran mereka.
            </p>
          </Reveal>
        ) : (
          <div className={`grid gap-6 ${testimonials.length === 1 ? 'mx-auto max-w-md' : `sm:grid-cols-2 ${testimonials.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}`}>
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={(i % 3) * 90} className="flex flex-col rounded-4xl border border-purple-100 bg-brand-lavender/40 p-6 shadow-soft">
                {t.image_url && (
                  <button onClick={() => setZoom(t)} className="mb-4 block cursor-zoom-in overflow-hidden rounded-2xl border border-slate-200" aria-label={`Lihat gambar testimoni ${t.name}`}>
                    <ShotImage src={assetUrl(t.image_url)} alt={`Tangkapan skrin testimoni ${t.name}`} />
                  </button>
                )}
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className={`h-4 w-4 ${k < t.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                  ))}
                </div>
                <p className="mb-5 flex-1 text-sm font-medium leading-relaxed text-slate-700">“{t.review}”</p>
                <div className="flex items-center gap-3 border-t border-purple-100 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-purple to-brand-blue font-bold text-white">{t.name.charAt(0).toUpperCase()}</div>
                  <div>
                    <div className="text-sm font-extrabold">{t.name}</div>
                    {t.role && <div className="text-xs text-slate-500">{t.role}</div>}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
      <Modal open={Boolean(zoom)} onClose={() => setZoom(null)} title={zoom ? `Testimoni • ${zoom.name}` : ''} size="max-w-xl" headerClass="bg-brand-ink text-white">
        {zoom && <img src={assetUrl(zoom.image_url)} alt={`Tangkapan skrin testimoni ${zoom.name}`} className="w-full" />}
      </Modal>
    </section>
  );
}
