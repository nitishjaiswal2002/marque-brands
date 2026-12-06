import { X } from 'lucide-react';
import './Modal.css';

export default function Modal({ open, onClose, labelledBy, closeLabel, header, children }) {
  return (
    <div
      className={`modal-backdrop${open ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {open && (
        <div className="modal-panel">
          <div className="modal-header">
            <div>{header}</div>
            <button type="button" className="modal-close" aria-label={closeLabel} onClick={onClose}>
              <X aria-hidden="true" size={20} />
            </button>
          </div>
          {children}
        </div>
      )}
    </div>
  );
}
