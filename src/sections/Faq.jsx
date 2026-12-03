import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { useStore } from '../context/StoreContext.jsx';

export default function Faq() {
  const { faqs } = useStore();
  const [open, setOpen] = useState(faqs[0]?.id ?? null);
  if (faqs.length === 0) return null;

  return (
    <section id="faq" className="bg-brand-lavender/60 py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="mb-12 text-center">
          <span className="eyebrow bg-white">Bantuan & Maklumat</span>
          <h2 className="section-title">SOALAN LAZIM <span className="text-gradient">(FAQ)</span></h2>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((f) => {
            const isOpen = open === f.id;
            return (
              <div key={f.id} className={`overflow-hidden rounded-2xl border bg-white transition-shadow ${isOpen ? 'border-brand-purple/30 shadow-soft' : 'border-purple-100'}`}>
                <h3>
                  <button onClick={() => setOpen(isOpen ? null : f.id)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans text-base font-extrabold hover:bg-slate-50">
                    {f.question}
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${isOpen ? 'rotate-180 bg-brand-purple text-white' : 'bg-brand-lavender text-brand-purple'}`}>
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="whitespace-pre-line px-5 pb-5 text-sm leading-relaxed text-slate-600">{f.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
