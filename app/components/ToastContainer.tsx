"use client";

import { useToast } from "../context/ToastContext";

const typeStyles = {
  success: "bg-emerald-600 text-white border-emerald-500/50",
  error: "bg-red-600/95 text-white border-red-500/30",
  info: "bg-blue-600/95 text-white border-blue-500/30",
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div
      className="fixed right-4 z-[9999] flex flex-col gap-2 w-full max-w-sm"
      style={{ top: "5.5rem" }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          onClick={() => removeToast(t.id)}
          className={`
            rounded-xl border-2 px-4 py-3 shadow-xl cursor-pointer
            animate-[slideInRight_0.3s_ease-out] backdrop-blur-sm
            ${typeStyles[t.type]}
          `}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
