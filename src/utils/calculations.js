export const calcFine = (grossWeight, purity) => {
  return +(grossWeight * (purity / 1000)).toFixed(4);
};

export const calcProductAmount = (fineWeight, pricePerGram, makingCharge = 0) => {
  return +(fineWeight * pricePerGram + makingCharge).toFixed(2);
};