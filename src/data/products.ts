export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  badge: string;
  skinType: string;
  description: string;
};

export const products: Product[] = [
  {
    id: "bee-venom-serum",
    name: "Bee Venom Anti-Aging Serum",
    price: 3500,
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=85",
    badge: "Firming",
    skinType: "Mature and tired skin",
    description:
      "A silky serum ritual inspired by bee venom peptides for a smoother, lifted glow.",
  },
  {
    id: "raw-honey-cleanser",
    name: "Raw Honey Hydrating Cleanser",
    price: 1850,
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=85",
    badge: "Hydrating",
    skinType: "Dry and sensitive skin",
    description:
      "A creamy honey cleanser that melts away daily buildup while leaving skin soft.",
  },
  {
    id: "propolis-moisturizer",
    name: "Propolis Glow Moisturizer",
    price: 2200,
    image:
      "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=1200&q=85",
    badge: "Glow",
    skinType: "Dull and uneven skin",
    description:
      "A cushiony daily cream with propolis-inspired nourishment for a healthy finish.",
  },
  {
    id: "royal-jelly-sunscreen",
    name: "Royal Jelly Sunscreen SPF 50",
    price: 1500,
    image:
      "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?auto=format&fit=crop&w=1200&q=85",
    badge: "SPF 50",
    skinType: "All skin types",
    description:
      "A soft-touch sunscreen ritual with royal jelly-inspired comfort and daily defense.",
  },
];

export function formatPrice(price: number) {
  return `KSH ${price}`;
}
