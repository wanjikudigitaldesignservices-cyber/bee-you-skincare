"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatPrice } from "@/data/products";
import {
  calculateCartSummary,
  formatKshFour,
  VAT_MULTIPLIER_DISPLAY,
} from "@/lib/cart";
import { useCartStore } from "@/store/cart-store";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
  onCheckoutSuccess: () => void;
};

const emptyForm = {
  name: "",
  phone: "",
  address: "",
};

export function CartDrawer({
  open,
  onClose,
  onCheckoutSuccess,
}: CartDrawerProps) {
  const [form, setForm] = useState(emptyForm);
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const decrementItem = useCartStore((state) => state.decrementItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const summary = useMemo(() => calculateCartSummary(items), [items]);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (itemCount === 0) {
      return;
    }

    clearCart();
    setForm(emptyForm);
    onCheckoutSuccess();
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        className={`absolute inset-0 bg-[#1f1a12]/45 transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
        aria-label="Close cart"
        onClick={onClose}
      />

      <aside
        className={`absolute inset-x-0 bottom-0 flex max-h-[92svh] flex-col rounded-t-2xl bg-[#FFFDF0] shadow-2xl transition-transform duration-300 sm:inset-y-0 sm:left-auto sm:h-full sm:max-h-none sm:w-[440px] sm:rounded-l-2xl sm:rounded-tr-none ${
          open
            ? "translate-y-0 sm:translate-x-0"
            : "translate-y-full sm:translate-x-full sm:translate-y-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="flex items-center justify-between border-b border-[#eadb9f] px-5 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8a6818]">
              Cart
            </p>
            <h2
              id="cart-title"
              className="text-xl font-semibold tracking-normal text-[#333333]"
            >
              Honey bag
            </h2>
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-[#d7c784] bg-white text-[#333333]"
            aria-label="Close cart"
            onClick={onClose}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex min-h-56 flex-col items-center justify-center rounded-lg border border-dashed border-[#d7c784] bg-white px-6 text-center">
              <ShoppingBag className="size-9 text-[#8a6818]" aria-hidden />
              <p className="mt-4 text-base font-semibold">Your cart is empty.</p>
              <p className="mt-2 text-sm leading-6 text-[#615b50]">
                Add a BEE YOU product to start your skincare ritual.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="grid grid-cols-[80px_1fr] gap-3 rounded-lg border border-[#eadb9f] bg-white p-3"
                >
                  <div className="relative aspect-square overflow-hidden rounded-md bg-[#FFFDD0]">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold leading-5 text-[#333333]">
                          {item.product.name}
                        </h3>
                        <p className="mt-1 font-mono text-sm font-bold text-[#5b4410]">
                          {formatPrice(item.product.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="grid size-10 shrink-0 place-items-center rounded-full text-[#8a3625] hover:bg-[#f8e7d8]"
                        aria-label={`Remove ${item.product.name}`}
                        onClick={() => removeItem(item.product.id)}
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        className="grid size-10 place-items-center rounded-full border border-[#d7c784] bg-[#FFFDF0]"
                        aria-label={`Decrease ${item.product.name} quantity`}
                        onClick={() => decrementItem(item.product.id)}
                      >
                        <Minus className="size-4" aria-hidden="true" />
                      </button>
                      <span className="min-w-8 text-center font-mono text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="grid size-10 place-items-center rounded-full border border-[#d7c784] bg-[#FFFDF0]"
                        aria-label={`Increase ${item.product.name} quantity`}
                        onClick={() => addItem(item.product)}
                      >
                        <Plus className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-5 rounded-lg border border-[#d7c784] bg-white p-4">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#615b50]">Subtotal</span>
                <span className="font-mono font-bold">
                  {formatKshFour(summary.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#615b50]">
                  VAT ({VAT_MULTIPLIER_DISPLAY})
                </span>
                <span className="font-mono font-bold">
                  {formatKshFour(summary.vat)}
                </span>
              </div>
              <div className="rounded-md bg-[#FFFDF0] px-3 py-2 font-mono text-xs text-[#5b4410]">
                VAT math: {summary.vatFormula}
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[#eadb9f] pt-3">
                <span className="font-semibold">Final total</span>
                <span className="font-mono text-lg font-bold">
                  {formatKshFour(summary.total)}
                </span>
              </div>
            </div>
          </div>

          <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                className="text-sm font-semibold text-[#333333]"
                htmlFor="checkout-name"
              >
                Name
              </label>
              <input
                id="checkout-name"
                required
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                className="mt-2 min-h-12 w-full rounded-lg border border-[#d7c784] bg-white px-4 text-base outline-none focus:border-[#FFBF00] focus:ring-4 focus:ring-[#FFBF00]/25"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                className="text-sm font-semibold text-[#333333]"
                htmlFor="checkout-phone"
              >
                Phone
              </label>
              <input
                id="checkout-phone"
                required
                value={form.phone}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    phone: event.target.value,
                  }))
                }
                className="mt-2 min-h-12 w-full rounded-lg border border-[#d7c784] bg-white px-4 text-base outline-none focus:border-[#FFBF00] focus:ring-4 focus:ring-[#FFBF00]/25"
                placeholder="+254 700 000 000"
                type="tel"
              />
            </div>
            <div>
              <label
                className="text-sm font-semibold text-[#333333]"
                htmlFor="checkout-address"
              >
                Delivery Address
              </label>
              <textarea
                id="checkout-address"
                required
                value={form.address}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    address: event.target.value,
                  }))
                }
                className="mt-2 min-h-24 w-full rounded-lg border border-[#d7c784] bg-white px-4 py-3 text-base outline-none focus:border-[#FFBF00] focus:ring-4 focus:ring-[#FFBF00]/25"
                placeholder="Apartment, street, city"
              />
            </div>
            <button
              type="submit"
              disabled={itemCount === 0}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#333333] px-5 text-sm font-bold text-white transition hover:bg-[#4a4334] disabled:cursor-not-allowed disabled:bg-[#c8bea2]"
            >
              Simulate Checkout
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
}
