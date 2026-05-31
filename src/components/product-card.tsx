"use client";

import Image from "next/image";
import { Plus, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/data/products";
import { useCartStore } from "@/store/cart-store";

type ProductCardProps = {
  product: Product;
  onAdded?: (productName: string) => void;
};

export function ProductCard({ product, onAdded }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAdd = () => {
    addItem(product);
    onAdded?.(product.name);
  };

  return (
    <article className="min-w-[82%] snap-center overflow-hidden rounded-lg border border-[#eadb9f] bg-white shadow-sm sm:min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#FFFDD0]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 82vw"
          className="object-cover transition duration-500 hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#FFFDF0] px-3 py-1 text-xs font-bold text-[#5b4410] shadow-sm">
          {product.badge}
        </span>
      </div>
      <div className="flex min-h-[250px] flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#74866A]">
          {product.skinType}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-6 tracking-normal text-[#333333]">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#615b50]">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="font-mono text-base font-bold text-[#333333]">
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            className="inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-[#FFBF00] px-4 text-sm font-bold text-[#333333] transition hover:bg-[#f2b500]"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus className="size-4" aria-hidden="true" />
            <span className="hidden lg:inline">Add</span>
            <ShoppingBag className="size-4 lg:hidden" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
