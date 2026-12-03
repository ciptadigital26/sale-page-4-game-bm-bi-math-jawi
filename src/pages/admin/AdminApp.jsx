import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Package, Gift, Receipt, HelpCircle, MessageSquareQuote, Settings, LogOut, Lock, Loader2, ExternalLink, AlertTriangle
} from 'lucide-react';
import BrandLogo from '../../components/BrandLogo.jsx';
import { supabase, supabaseConfigured } from '../../lib/supabase.js';
import { previewAllowed } from '../../lib/preview.js';
import OverviewTab from './OverviewTab.jsx';
import ProductsTab from './ProductsTab.jsx';
import ComboTab from './ComboTab.jsx';
import OrdersTab from './OrdersTab.jsx';
import FaqTab from './FaqTab.jsx';
import TestimonialsTab from './TestimonialsTab.jsx';
import SettingsTab from './SettingsTab.jsx';
import { inputCls } from './ui.jsx';

const TABS = [
  { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard, el: OverviewTab },
  { id: 'products', label: 'Produk & Harga', icon: Package, el: ProductsTab },
  { id: 'combo', label: 'Combo & Promosi', icon: Gift, el: ComboTab },
  { id: 'orders', label: 'Pesanan & Bayaran', icon: Receipt, el: OrdersTab },
  { id: 'faq', label: 'FAQ', icon: HelpCircle, el: FaqTab },
  { id: 'testimonials', label: 'Testimoni', icon: MessageSquareQuote, el: TestimonialsTab },
  { id: 'settings', label: 'Hubungan & Halaman', icon: Settings, el: SettingsTab }
];

function Shell({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-lavender via-white to-blue-50 p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center"><Link to="/"><BrandLogo /></Link></div>
        <div className="card p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}

function Login({ onDone }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (err) setError('E-mel atau kata laluan tidak sah.');
    else onDone();
  };
  return (
    <Shell>
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-lavender text-brand-purple"><Lock className="h-7 w-7" /></div>
        <h1 className="font-display text-2xl font-extrabold">Log Masuk Pentadbir</h1>
        <p className="text-sm text-slate-500">Akses terhad kepada pentadbir Cipta Digital.</p>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <input className={inputCls} type="email" autoComplete="username" required placeholder="E-mel admin" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className={inputCls} type="password" autoComplete="current-password" required placeholder="Kata laluan" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-sm font-bold text-rose-600">{error}</p>}
        <button disabled={busy} className="btn-primary w-full py-3 text-sm">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : 'MASUK DASHBOARD'}</button>
      </form>
    </Shell>
  );
}

function Dashboard({ mode, user, onLogout }) {
  const [tab, setTab] = useState(() => {
    try {
      return sessionStorage.getItem('cd_admin_tab') || 'overview';
    } catch {
      return 'overview';
    }
  });
  useEffect(() => {
    try {
      sessionStorage.setItem('cd_admin_tab', tab);
    } catch {
      /* storan disekat */
    }
  }, [tab]);
  const Active = (TABS.find((t) => t.id === tab) || TABS[0]).el;

  return (
    <div className="min-h-screen bg-slate-50">
      {mode === 'preview' && (
        <div className="flex items-center justify-center gap-2 bg-amber-400 px-4 py-2 text-center text-xs font-bold text-amber-950">
          <AlertTriangle className="h-4 w-4" /> MOD PRATONTON TEMPATAN — data disimpan dalam pelayar ini sahaja. Lihat README untuk menyambung Supabase.
        </div>
      )}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-3">
            <BrandLogo />
            <span className="hidden rounded-lg bg-brand-ink px-2 py-1 text-[10px] font-extrabold text-white sm:inline">ADMIN</span>
          </div>
          <div className="flex items-center gap-2">
            {user?.email && <span className="hidden text-xs text-slate-500 md:inline">{user.email}</span>}
            <Link to="/" className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold hover:bg-slate-200"><ExternalLink className="h-4 w-4" /> <span className="hidden sm:inline">Lihat Laman</span></Link>
            {onLogout && <button onClick={onLogout} className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold hover:bg-rose-50 hover:text-rose-600"><LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Log Keluar</span></button>}
          </div>
        </div>
      </header>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row">
        <nav className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:w-56 lg:shrink-0 lg:flex-col lg:px-0" aria-label="Menu admin">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)} className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${tab === id ? 'bg-brand-purple text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100'}`}>
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </nav>
        <div className="min-w-0 flex-1">
          <Active mode={mode} goTo={setTab} />
        </div>
      </div>
    </div>
  );
}

export default function AdminApp() {
  const [state, setState] = useState({ status: 'checking' });
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    document.title = 'Admin | Cipta Digital';
    if (!supabaseConfigured) {
      setState({ status: 'unconfigured' });
      return;
    }
    const verify = async (session) => {
      if (!session) return setState({ status: 'login' });
      const { data } = await supabase.from('admins').select('user_id').eq('user_id', session.user.id).maybeSingle();
      setState(data ? { status: 'ok', user: session.user } : { status: 'forbidden', user: session.user });
    };
    supabase.auth.getSession().then(({ data }) => verify(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setTimeout(() => verify(session), 0);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    setState({ status: 'login' });
  };

  if (state.status === 'checking') return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-brand-purple" /></div>;

  if (state.status === 'unconfigured') {
    if (preview) return <Dashboard mode="preview" />;
    return (
      <Shell>
        <h1 className="mb-2 font-display text-2xl font-extrabold">Admin belum dikonfigurasi</h1>
        <p className="mb-4 text-sm text-slate-600">
          Admin Dashboard memerlukan Supabase untuk log masuk yang selamat dan penyimpanan data. Tetapkan <code className="rounded bg-slate-100 px-1">VITE_SUPABASE_URL</code> dan <code className="rounded bg-slate-100 px-1">VITE_SUPABASE_ANON_KEY</code> — lihat README.
        </p>
        {previewAllowed ? (
          <button onClick={() => setPreview(true)} className="btn-yellow w-full py-3 text-sm">Buka Mod Pratonton Tempatan</button>
        ) : (
          <Link to="/" className="btn-soft w-full py-3 text-sm">Kembali ke Laman Utama</Link>
        )}
      </Shell>
    );
  }

  if (state.status === 'login') return <Login onDone={() => {}} />;

  if (state.status === 'forbidden') {
    return (
      <Shell>
        <h1 className="mb-2 font-display text-2xl font-extrabold">Tiada akses admin</h1>
        <p className="mb-4 text-sm text-slate-600">Akaun <strong>{state.user.email}</strong> belum didaftarkan sebagai pentadbir. Tambah akaun ini ke jadual <code>admins</code> (lihat README).</p>
        <button onClick={logout} className="btn-soft w-full py-3 text-sm">Log Keluar</button>
      </Shell>
    );
  }

  return <Dashboard mode="supabase" user={state.user} onLogout={logout} />;
}
