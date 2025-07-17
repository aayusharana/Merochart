const formatNumber = (number: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "decimal",
    currency: "INR",
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(number);
};

export default formatNumber;
