import { useEffect } from "react";
import { CircleCheck } from "lucide-react";

type ToastProps = {
  message: string | null; // null na toast kaattaadhu
  onClose: () => void;
};

export default function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    // 3.5 second apram thaanaa maraiyum
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-espresso px-5 py-3 text-[13px] font-semibold text-cream shadow-xl"
    >
      <CircleCheck size={16} className="text-matcha" />
      {message}
    </div>
  );
}