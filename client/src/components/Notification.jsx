import { CheckCircle2, AlertCircle, X } from 'lucide-react';

function Notification({ type = 'success', message, onClose }) {
  if (!message) return null;

  const isError = type === 'error';

  return (
    <div className={`notification ${isError ? 'notification-error' : 'notification-success'}`} role="alert">
      <div className="notification-content">
        {isError ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
        <span>{message}</span>
      </div>
      {onClose && (
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Dismiss notification">
          <X size={16} />
        </button>
      )}
    </div>
  );
}

export default Notification;
