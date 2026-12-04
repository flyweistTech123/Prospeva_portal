export const formatMoney = (amount, currency = "") => {
  const n = Number(amount ?? 0);
  const formatted = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n);
  return currency ? `${formatted} ${currency}` : formatted;
};

export const formatCompact = (amount, currency = "") => {
  const n = Number(amount ?? 0);
  const abs = Math.abs(n);
  let short;
  if (abs >= 1_000_000) short = `${(n / 1_000_000).toFixed(2)}M`;
  else if (abs >= 1_000) short = `${(n / 1_000).toFixed(0)}K`;
  else short = `${n}`;
  return currency ? `${short} ${currency}` : short;
};

export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }) : "—";