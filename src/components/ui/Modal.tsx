import { ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function Modal({ open, title, onClose, children, footer }: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/10 dark:bg-white/10 px-4 py-6">
      <div className="w-full max-w-2xl rounded-[32px] border border-panel bg-card p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold text-body">{title}</p>
            <p className="text-sm text-muted">Complete the form to continue.</p>
          </div>
          <button onClick={onClose} className="rounded-2xl bg-panel px-3 py-2 text-sm text-body hover:bg-surface">Close</button>
        </div>
        <div className="space-y-6">{children}</div>
        {footer && <div className="mt-6 flex flex-wrap items-center gap-3">{footer}</div>}
      </div>
    </div>
  );
}

