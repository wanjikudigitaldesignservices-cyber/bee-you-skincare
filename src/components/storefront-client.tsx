"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  Leaf,
  Menu,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import type { Product } from "@/data/products";
import { useCartStore } from "@/store/cart-store";
import { BeeBot } from "@/components/bee-bot";
import { CartDrawer } from "@/components/cart-drawer";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { ProductCard } from "@/components/product-card";
import { SuccessToast } from "@/components/success-toast";

type StorefrontClientProps = {
  products: Product[];
};

export function StorefrontClient({ products }: StorefrontClientProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const itemCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  );

  const showToast = (message: string) => {
    setToast(message);

    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }

    toastTimer.current = setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF0] text-[#333333]">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/15 bg-[#333333]/75 backdrop-blur-xl">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex min-h-11 items-center gap-2 text-white"
            aria-label="BEE YOU home"
          >
            <span className="grid size-10 place-items-center rounded-full bg-[#FFBF00] text-[#333333]">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold tracking-[0.18em]">
              BEE YOU
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-white/85 sm:flex">
            <a className="min-h-11 py-3 hover:text-white" href="#products">
              Shop
            </a>
            <a className="min-h-11 py-3 hover:text-white" href="#ritual">
              Ritual
            </a>
            <a className="min-h-11 py-3 hover:text-white" href="#checkout">
              Checkout
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="hidden min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition hover:bg-white/10 sm:flex"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              Cart
              {itemCount > 0 ? (
                <span className="rounded-full bg-[#FFBF00] px-2 py-0.5 text-xs text-[#333333]">
                  {itemCount}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-white/25 text-white sm:hidden"
              aria-label="Open cart menu"
              onClick={() => setIsCartOpen(true)}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="pb-28 sm:pb-0">
        <section className="relative isolate flex min-h-[82svh] items-end overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1800&q=88"
            alt="Honey-toned skincare bottles and natural self-care products"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#1f1a12]/45" />
          <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-7 px-5 pb-12 pt-28 text-white sm:px-6 sm:pb-20 lg:px-8">
            <p className="w-fit rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] backdrop-blur">
              Organic honey rituals
            </p>
            <div className="max-w-2xl">
              <h1 className="text-5xl font-semibold leading-[0.95] tracking-normal sm:text-7xl lg:text-8xl">
                BEE YOU
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/88 sm:text-lg">
                Honey-based skincare for soft, nourished, everyday radiance.
                Layer raw honey hydration, propolis glow, royal jelly SPF, and
                a silky anti-aging serum.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FFBF00] px-6 text-sm font-bold text-[#333333] shadow-lg shadow-black/20 transition hover:bg-[#f2b500]"
              >
                Shop the Glow
                <Sparkles className="size-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 px-6 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag className="size-4" aria-hidden="true" />
                View Cart
              </button>
            </div>
          </div>
        </section>

        <section className="border-y border-[#eadb9f] bg-[#FFFDD0]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-5 py-5 sm:grid-cols-3 sm:px-6 lg:px-8">
            {[
              { icon: Leaf, label: "Honey-based formulas" },
              { icon: ShieldCheck, label: "Mock SPF ritual included" },
              { icon: Truck, label: "Nairobi-ready delivery form" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex min-h-14 items-center gap-3 text-sm font-semibold text-[#333333]"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white">
                  <item.icon className="size-5 text-[#74866A]" aria-hidden />
                </span>
                {item.label}
              </div>
            ))}
          </div>
        </section>

        <section id="products" className="bg-[#FFFDF0] py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#8a6818]">
                  Shop BEE YOU
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-normal text-[#333333] sm:text-4xl">
                  Honey-glow essentials
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#5f5a4d]">
                Swipe on mobile or browse the full product grid on larger
                screens.
              </p>
            </div>

            <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 md:grid-cols-4 no-scrollbar">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdded={(name) => showToast(`${name} added to cart.`)}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="ritual" className="bg-white py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#8a6818]">
                Daily ritual
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-normal text-[#333333] sm:text-4xl">
                Cleanse, treat, glow, protect.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["01", "Cleanse with Raw Honey Hydrating Cleanser."],
                ["02", "Treat with Bee Venom Anti-Aging Serum."],
                ["03", "Seal glow with Propolis Glow Moisturizer."],
                ["04", "Finish mornings with Royal Jelly Sunscreen SPF 50."],
              ].map(([step, copy]) => (
                <div
                  key={step}
                  className="rounded-lg border border-[#eadb9f] bg-[#FFFDF0] p-4"
                >
                  <span className="font-mono text-xs font-bold text-[#8a6818]">
                    {step}
                  </span>
                  <p className="mt-3 text-sm leading-6 text-[#4a453c]">
                    {copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="checkout" className="bg-[#FFFDD0] py-10 text-center">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-5">
            <h2 className="text-2xl font-semibold tracking-normal text-[#333333]">
              Ready for your honey ritual?
            </h2>
            <p className="max-w-xl text-sm leading-6 text-[#5f5a4d]">
              Open the cart to review VAT at four decimal places, enter your
              delivery details, and simulate checkout.
            </p>
            <button
              type="button"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#333333] px-6 text-sm font-bold text-white transition hover:bg-[#4a4334]"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              Checkout
            </button>
          </div>
        </section>
      </main>

      <MobileBottomNav
        itemCount={itemCount}
        onCartClick={() => setIsCartOpen(true)}
      />
      <CartDrawer
        open={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckoutSuccess={() =>
          showToast("Checkout simulated. Your BEE YOU cart is clear.")
        }
      />
      <BeeBot />
      <SuccessToast message={toast} />
    </div>
  );
}
