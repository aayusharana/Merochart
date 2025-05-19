const calculateTotal = (quantity: string, price: string): number => {
  const quantityValue = parseFloat(quantity);
  const priceValue = parseFloat(price);
  if (!isNaN(quantityValue) && !isNaN(priceValue)) {
    const total = quantityValue * priceValue;

    return Math.round((total + Number.EPSILON) * 100) / 100;
  }
  return 0;
};

export default calculateTotal;
