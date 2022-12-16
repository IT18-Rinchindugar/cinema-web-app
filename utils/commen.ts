export const priceT = (number: string): string => {
  if (!number) {
    return "0";
  }
  return Number(number)
    .toFixed()
    .replace(/./g, (c, i, a) => {
      const sep = ",";
      return i && c !== "." && (a.length - i) % 3 === 0 ? sep + c : c;
    });
};
