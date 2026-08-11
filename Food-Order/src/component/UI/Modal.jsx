import { createPortal } from "react-dom";
import { useEffect } from "react";
import { useRef } from "react";
export default function Modal({ children, open, onClose, className = "" }) {
  const dialog = useRef(null);

  useEffect(() => {
    const modal = dialog.current;
    if (open) {
      modal.showModal();
    } else {
      modal.close();
    }
    return () => {
      if (dialog.current) {
        dialog.current.close();
      }
    };
  }, [open]);

  return createPortal(
    <dialog className={`modal ${className}`} ref={dialog} onClose={onClose}>
      {children}
    </dialog>,
    document.getElementById("modal"),
  );
}
