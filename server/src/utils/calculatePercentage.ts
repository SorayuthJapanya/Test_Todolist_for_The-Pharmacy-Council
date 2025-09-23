export const calculatePercentage = (val: number, total: number) => {
  let percentage = (val / total) * 100;
  return percentage.toFixed(2);
};
