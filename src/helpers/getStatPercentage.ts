export const getStatPercentage = (value: number, max: number): number =>
  Math.min(100, Math.round((value / max) * 100));
