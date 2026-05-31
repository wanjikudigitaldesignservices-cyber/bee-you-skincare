import { products } from "@/data/products";
import { StorefrontClient } from "@/components/storefront-client";

export default function Home() {
  return <StorefrontClient products={products} />;
}
