"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearToast } from "@/store/slices/uiSlice";
import { cn } from "@/lib/utils";

const toneClasses = {
  success: "bg-emerald-50 border-emerald-200 text-emerald-900",
  error: "bg-red-50 border-red-200 text-red-900",
  info: "bg-primary-soft border-primary/20 text-navy",
};

export function Toast() {
  const dispatch = useAppDispatch();
  const toast = useAppSelector((state) => state.ui.activeToast);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => dispatch(clearToast()), 3500);
    return () => clearTimeout(timer);
  }, [toast, dispatch]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-[14px] border px-4 py-3 text-[14px] font-medium shadow-lg",
        toneClasses[toast.type]
      )}
    >
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={() => dispatch(clearToast())}
        aria-label="Dismiss notification"
        className="p-0.5 rounded hover:bg-black/5 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
