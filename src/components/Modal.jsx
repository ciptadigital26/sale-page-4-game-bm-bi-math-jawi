import { X } from 'lucide-react';
import { useModal } from '../hooks/useModal.js';

export default function Modal({ open, onClose, title, children, size = 'max-w-lg', headerClass = 'bg-gradient-to-r from-brand-purple to-brand-blue text-white', icon = null }) {
  useModal(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-brand-ink/70 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div onClick={(e) => e.stopPropagation()} className={`animate-pop flex max-h-[94vh] w-full ${size} flex-col overflow-hidden rounded-t-4xl bg-white shadow-2xl sm:rounded-4xl`}>
        <div className={`flex items-center justify-between gap-3 px-5 py-4 sm:px-6 ${headerClass}`}>
          <div className="flex items-center gap-2 font-display text-lg font-extrabold leading-tight">
            {icon}
            <span>{title}</span>
          </div>
          <button onClick={onClose} aria-label="Tutup" className="rounded-xl bg-white/15 p-2 hover:bg-white/25">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
