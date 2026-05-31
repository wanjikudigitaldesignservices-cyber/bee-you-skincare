"use client";

import { Home, ShoppingBag, Sparkles, Sun } from "lucide-react";

type MobileBottomNavProps = {
  itemCount: number;
  onCartClick: () => void;
};

export function MobileBottomNav({
  itemCount,
  onCartClick,
}: MobileBottomNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-[#d7c784] bg-[#FFFDF0]/95 px-3 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] pt-2 shadow-[0_-10px_30px_rgba(51,51,51,0.12)] backdrop-blur sm:hidden">
      <div className="mx-auto grid max-w-md grid-cols-4 gap-2">
        <a
          href="#top"
          className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg text-xs font-semibold text-[#333333]"
        >
          <Home className="size-5" aria-hidden="true" />
          Home
        </a>
        <a
          href="#products"
          className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg text-xs font-semibold text-[#333333]"
        >
          <Sparkles className="size-5" aria-hidden="true" />
          Shop
        </a>
        <a
          href="#ritual"
          className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg text-xs font-semibold text-[#333333]"
        >
          <Sun className="size-5" aria-hidden="true" />
          Ritual
        </a>
        <button
          type="button"
          className="relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg bg-[#FFBF00] text-xs font-bold text-[#333333]"
          onClick={onCartClick}
        >
          <ShoppingBag className="size-5" aria-hidden="true" />
          Cart
          {itemCount > 0 ? (
            <span className="absolute right-3 top-1 grid size-5 place-items-center rounded-full bg-[#333333] text-[10px] text-white">
              {itemCount}
            </span>
          ) : null}
        </button>
      </div>
    </nav>
  );
}
