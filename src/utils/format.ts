
export const formatProductCode = (val: string): string => {
  let formatted = '';
  const cleanVal = val.toUpperCase().replace(/[^A-Z0-9]/g, '');
  for (let i = 0; i < cleanVal.length; i++) {
    if (i > 0 && i % 5 === 0 && i < 30) {
      formatted += '-';
    }
    formatted += cleanVal[i];
  }
  return formatted.slice(0, 35);
};
