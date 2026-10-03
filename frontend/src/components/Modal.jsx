import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

// Follows modern-web-guidance "light-dismiss-a-dialog":
// Uses native <dialog closedby="any" aria-labelledby="...">, opened with showModal(),
// and includes fallback backdrop-click detection for browsers without native closedBy support.
export default function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-xl' }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      if (onClose) onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without native closedby="any" support
    let handleBackdropClick = null;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      handleBackdropClick = (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (isDialogContent) return;
        dialog.close();
      };
      dialog.addEventListener('click', handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (handleBackdropClick) {
        dialog.removeEventListener('click', handleBackdropClick);
      }
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="modal-dialog-title"
      className={`w-full ${maxWidth} rounded-2xl bg-white p-0 text-slate-900 shadow-2xl border border-slate-200 open:animate-in open:fade-in open:zoom-in-95`}
    >
      <div className="flex items-center justify-between px-6 py-4 bg-forest-900 text-white rounded-t-2xl">
        <h3 id="modal-dialog-title" className="text-base font-bold tracking-tight">
          {title}
        </h3>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="p-1.5 rounded-lg text-forest-200 hover:text-white hover:bg-forest-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="p-6 max-h-[80vh] overflow-y-auto">{children}</div>
    </dialog>
  );
}
