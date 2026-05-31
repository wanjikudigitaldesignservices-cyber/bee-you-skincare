"use client";

import { CheckCircle2 } from "lucide-react";

type SuccessToastProps = {
  message: string | null;
};

export function SuccessToast({ message }: SuccessToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed left-4 right-4 top-20 z-[60] mx-auto flex max-w-md items-center gap-3 rounded-lg border border-[#d7c784] bg-white px-4 py-3 text-sm font-semibold text-[#333333] shadow-xl transition sm:left-auto sm:right-6 ${
        message
          ? "translate-y-0 opacity-100"
          : "-translate-y-4 pointer-events-none opacity-0"
      }`}
    >
      <CheckCircle2 className="size-5 shrink-0 text-[#74866A]" aria-hidden />
      <span>{message}</span>
    </div>
  );
}
