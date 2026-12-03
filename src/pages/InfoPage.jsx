import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import NotFound from './NotFound.jsx';

export default function InfoPage() {
  const { slug } = useParams();
  const { settings } = useStore();
  const page = settings.pages?.[slug];
  useEffect(() => {
    if (page) document.title = `${page.title} | Cipta Digital`;
  }, [page]);
  if (!page) return <NotFound />;
  return (
    <div className="bg-gradient-to-b from-brand-lavender to-white px-4 py-12">
      <article className="card mx-auto max-w-3xl p-6 sm:p-10">
        <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-purple hover:underline"><ArrowLeft className="h-4 w-4" /> Laman Utama</Link>
        <h1 className="mb-6 font-display text-4xl font-extrabold">{page.title}</h1>
        <div className="space-y-4 text-[15px] leading-relaxed text-slate-700">
          {String(page.body || '').split(/\n{2,}/).map((para, i) => (
            <p key={i} className="whitespace-pre-line">{para}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
