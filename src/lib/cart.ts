export const VAT_MULTIPLIER = 0.16;
export const VAT_MULTIPLIER_DISPLAY = "0.1600";

export type PricedCartItem = {
  quantity: number;
  product: {
    price: number;
  };
};

export function toFourDecimalNumber(value: number) {
  return Number(value.toFixed(4));
}

export function formatKshFour(value: number) {
  return `KSH ${toFourDecimalNumber(value).toFixed(4)}`;
}

export function calculateCartSummary(items: PricedCartItem[]) {
  const subtotal = toFourDecimalNumber(
    items.reduce(
      (runningTotal, item) =>
        runningTotal + item.product.price * item.quantity,
      0,
    ),
  );
  const vat = toFourDecimalNumber(subtotal * VAT_MULTIPLIER);
  const total = toFourDecimalNumber(subtotal + vat);

  return {
    subtotal,
    vat,
    total,
    vatFormula: `${subtotal.toFixed(4)} * ${VAT_MULTIPLIER_DISPLAY}`,
  };
}
