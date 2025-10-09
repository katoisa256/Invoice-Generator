export const formatCurrency = (
  amount,
  currencyCode = 'INR',
  minimumFractionDigits
) => {
  let locale = 'en-IN';
  let minDigits = minimumFractionDigits;

  if (currencyCode === 'USD') {
    locale = 'en-US';
  } else if (currencyCode === 'UGX') {
    locale = 'en-UG';
    if (minDigits === undefined) minDigits = 0;
  }

  if (minDigits === undefined) minDigits = 2;

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: minDigits,
  }).format(amount);
};

export const getCurrencySymbol = (currencyCode) => {
  return formatCurrency(0, currencyCode).replace(/[\d.,\s]/g, '');
};
