import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderPlaced from './pages/OrderPlaced.jsx';
import OrderLookup from './pages/OrderLookup.jsx';
import InfoPage from './pages/InfoPage.jsx';
import NotFound from './pages/NotFound.jsx';

// Admin dimuatkan berasingan supaya tidak melambatkan sales page
const AdminApp = lazy(() => import('./pages/admin/AdminApp.jsx'));

const Spinner = () => (
  <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-brand-purple" /></div>
);

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="pesanan" element={<OrderPlaced />} />
        <Route path="semak" element={<OrderLookup />} />
        <Route path="halaman/:slug" element={<InfoPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="admin/*" element={<Suspense fallback={<Spinner />}><AdminApp /></Suspense>} />
    </Routes>
  );
}
