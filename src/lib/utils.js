export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(value) {
  return new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0,
  }).format(value);
}

export function getLevelProgress(xp, currentLevel) {
  const base = currentLevel * 100;
  return Math.min(100, Math.round((xp / base) * 100));
}