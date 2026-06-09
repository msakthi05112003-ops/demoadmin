import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { useEffect } from 'react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description: string;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  useEffect(() => {
    const timers = toasts.map((toast) => {
      return window.setTimeout(() => onRemove(toast.id), 4100);
    });
    return () => timers.forEach(window.clearTimeout);
  }, [toasts, onRemove]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {toasts.map((toast) => {
        const config = {
          success: { icon: CheckCircle2, bg: 'bg-emerald-500/12 border-emerald-400/20 text-emerald-200' },
          error: { icon: XCircle, bg: 'bg-red-500/12 border-red-400/20 text-red-200' },
          info: { icon: Info, bg: 'bg-cyan-500/12 border-cyan-400/20 text-cyan-200' },
        }[toast.type];
        const Icon = config.icon;
        return (
          <div key={toast.id} className={`flex w-96 items-start gap-3 rounded-3xl border border-panel bg-card p-4 ${config.bg}`}>
            <Icon className="mt-1 h-5 w-5" />
            <div>
              <p className="font-semibold text-body">{toast.title}</p>
              <p className="mt-1 text-sm text-muted">{toast.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

