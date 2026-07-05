export const getFinalPrice = (product) => {
  if (!product) return 0;
  if (product.finalPrice != null) return product.finalPrice;
  const price = product.price || 0;
  const discount = product.discount || 0;
  return Math.round(price - (price * discount) / 100);
};

export const formatCurrency = (amount) => `₹${Number(amount).toLocaleString()}`;
