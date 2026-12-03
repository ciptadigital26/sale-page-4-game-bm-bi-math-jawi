import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

const ToastContext = createContext(() => {});

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const show = useCallback(
    (msg, type = 'success') => {
      const id = ++idRef.current;
      setToasts((t) => [...t.slice(-2), { id, msg, type }]);
      setTimeout(() => dismiss(id), 3800);
    },
    [dismiss]
  );

  const icon = { success: CheckCircle2, info: Info, error: AlertTriangle };
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-20 z-[70] flex flex-col items-center gap-2 px-4" aria-live="polite">
        {toasts.map((t) => {
          const Icon = icon[t.type] || Info;
          return (
            <div key={t.id} className="animate-pop pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-white/10 bg-brand-ink px-4 py-3 text-white shadow-2xl">
              <Icon className={`h-5 w-5 shrink-0 ${t.type === 'error' ? 'text-rose-400' : 'text-brand-yellow'}`} />
              <p className="flex-1 text-sm font-semibold">{t.msg}</p>
              <button onClick={() => dismiss(t.id)} aria-label="Tutup notifikasi" className="rounded-lg p-1 text-white/60 hover:bg-white/10 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
