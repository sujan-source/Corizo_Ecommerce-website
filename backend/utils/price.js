const getFinalPrice = (product) => {
  const price = product.price || 0;
  const discount = product.discount || 0;
  return Math.round(price - (price * discount) / 100);
};

const formatProduct = (product) => {
  const obj = product.toObject ? product.toObject() : { ...product };
  return { ...obj, finalPrice: getFinalPrice(obj) };
};

module.exports = { getFinalPrice, formatProduct };
