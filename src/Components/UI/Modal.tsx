import { useEffect } from "react";
import type { ReactNode } from "react";
import { X } from "lucide-react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

export default function Modal({ open, onClose, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;

    // Esc key press panna close
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    // Modal open irukkumbodhu background scroll aagakoodadhu
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    // Dark background. Adhula click panna close aagum.
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-espresso/60 p-4"
      onClick={onClose}
    >
      {/* White card. Inga click panna close aagaadhu (stopPropagation) */}
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-md overflow-hidden rounded-[28px] bg-cream p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-5 top-5 z-10 rounded-full p-1 hover:bg-espresso/10"
        >
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  );
}