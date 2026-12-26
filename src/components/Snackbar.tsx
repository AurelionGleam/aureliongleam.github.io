import { useEffect } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export interface SnackbarMessage {
  id: number;
  text: string;
  tone: 'success' | 'error';
}

interface SnackbarProps {
  message: SnackbarMessage | null;
  onDismiss: () => void;
}

export function Snackbar({ message, onDismiss }: SnackbarProps) {
  useEffect(() => {
    if (!message) return;
    const timeout = window.setTimeout(onDismiss, 3400);
    return () => window.clearTimeout(timeout);
  }, [message, onDismiss]);

  const Icon = message?.tone === 'error' ? AlertCircle : CheckCircle2;

  return (
    <div
      className={`snackbar ${message ? 'is-visible' : ''}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="snackbar-icon" aria-hidden="true">
        <Icon size={19} strokeWidth={2} />
      </span>
      <span className="snackbar-text">{message?.text ?? ''}</span>
      <button type="button" className="snackbar-close" onClick={onDismiss} aria-label="关闭提示">
        <X size={17} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
}
