import { formatCurrency, getFinalPrice } from '../utils/price';

const PriceDisplay = ({ product, size = 'normal' }) => {
  const finalPrice = getFinalPrice(product);
  const hasDiscount = (product.discount || 0) > 0;

  return (
    <div className={`price-display ${size}`}>
      <span className="final-price">{formatCurrency(finalPrice)}</span>
      {hasDiscount && (
        <>
          <span className="original-price">{formatCurrency(product.price)}</span>
          <span className="discount-badge">{product.discount}% OFF</span>
        </>
      )}
    </div>
  );
};

export default PriceDisplay;
