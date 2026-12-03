import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, X, Gift, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { useModal } from '../hooks/useModal.js';
import { formatRM } from '../../shared/pricing.js';

export default function CartDrawer() {
  const { drawerOpen, setDrawerOpen, lines, total, remove, cart, addCombo } = useCart();
  const { combo, comboPricing } = useStore();
  const navigate = useNavigate();
  const close = () => setDrawerOpen(false);
  useModal(drawerOpen, close);
  if (!drawerOpen) return null;

  // Cadangan naik taraf: jika jumlah game individu ≥ 2 dan Combo lebih berbaloi
  const individualTotal = lines.filter((l) => l.kind === 'product').reduce((s, l) => s + l.price, 0);
  const showUpsell = combo?.active && !cart.combo && lines.length >= 2 && comboPricing.price - individualTotal < 25;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end bg-brand-ink/60 backdrop-blur-sm" onClick={close} role="dialog" aria-modal="true" aria-label="Troli pembelian">
      <div onClick={(e) => e.stopPropagation()} className="animate-drawer flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="h-5 w-5 text-brand-purple" />
            <h3 className="font-display text-xl font-extrabold">Troli Pembelian ({lines.length})</h3>
          </div>
          <button onClick={close} aria-label="Tutup troli" className="rounded-xl bg-slate-100 p-2 hover:bg-slate-200"><X className="h-5 w-5" /></button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {lines.length === 0 ? (
            <div className="py-16 text-center">
              <div className="mb-3 text-5xl">🛒</div>
              <p className="mb-1 font-bold text-slate-700">Troli anda masih kosong</p>
              <p className="mb-6 text-sm text-slate-500">Pilih game individu atau Pakej Combo 4 + 1.</p>
              <Link to="/#pakej-combo" onClick={close} className="btn-primary px-5 py-3 text-sm">Lihat Pakej Combo</Link>
            </div>
          ) : (
            lines.map((l) => (
              <div key={l.id} className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${l.kind === 'combo' ? 'border-brand-yellow bg-amber-50' : 'border-purple-100 bg-brand-lavender/60'}`}>
                <div>
                  <div className="text-sm font-extrabold">{l.name}</div>
                  {l.kind === 'combo' && (
                    <div className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-amber-700"><Gift className="h-3.5 w-3.5" /> + {comboPricing.bonus?.name} PERCUMA</div>
                  )}
                  <div className="mt-0.5 font-extrabold text-brand-purple">{formatRM(l.price)}</div>
                </div>
                <button onClick={() => remove(l.kind === 'combo' ? 'combo' : l.id)} aria-label={`Buang ${l.name}`} className="rounded-xl p-2 text-rose-500 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))
          )}

          {showUpsell && (
            <div className="rounded-2xl border-2 border-dashed border-brand-purple/30 bg-white p-4">
              <p className="text-sm font-bold">
                💡{' '}
                {comboPricing.price > individualTotal
                  ? `Tambah ${formatRM(comboPricing.price - individualTotal)} sahaja untuk naik taraf ke `
                  : `Jimat ${formatRM(individualTotal - comboPricing.price)} dengan naik taraf ke `}
                <span className="text-brand-purple">Combo 4 + 1</span> — dapat semua {comboPricing.included.length} game + {comboPricing.bonus?.name} percuma!
              </p>
              <button onClick={() => addCombo()} className="btn-yellow mt-3 w-full py-2.5 text-sm">Naik Taraf ke Combo</button>
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <div className="space-y-4 border-t border-slate-100 bg-slate-50 p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-600">Jumlah Bayaran</span>
              <span className="font-display text-3xl font-extrabold text-brand-purple">{formatRM(total)}</span>
            </div>
            <button onClick={() => { close(); navigate('/checkout'); }} className="btn-primary w-full py-4 text-sm">
              TERUSKAN KE CHECKOUT <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
