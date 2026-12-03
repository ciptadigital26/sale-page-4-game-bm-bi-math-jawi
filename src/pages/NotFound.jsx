import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <div className="mb-4 text-7xl">🧭</div>
      <h1 className="mb-2 font-display text-4xl font-extrabold">Halaman tidak ditemui</h1>
      <p className="mb-8 text-slate-600">Mungkin pautan telah berubah. Jom kembali ke laman utama.</p>
      <Link to="/" className="btn-primary px-6 py-3.5">Laman Utama</Link>
    </div>
  );
}
