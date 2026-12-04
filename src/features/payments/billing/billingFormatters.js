// src/features/billing/billingFormatters.js

export const formatMoney = (amount, currency) => {
  const n = Number(amount ?? 0);
  const formatted = new Intl.NumberFormat("en-US", { 
    maximumFractionDigits: 2 
  }).format(n);
  
  return currency ? `${formatted} ${currency}` : formatted;
};

export const formatDate = (iso) => {
  if (!iso || iso === "Not scheduled") return iso || "—";
  return new Date(iso).toLocaleDateString("en-US", { 
    dateStyle: "medium" 
  });
};

export const STATUS_BADGES = {
  Paid:    "bg-green-50 text-green-700 border-green-200",
  Open:    "bg-amber-50 text-amber-700 border-amber-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Overdue: "bg-red-50 text-red-700 border-red-200",
  Draft:   "bg-slate-50 text-slate-700 border-slate-200",
  Void:    "bg-slate-100 text-slate-600 border-slate-200",
};

export const statusBadge = (status) => {
  return STATUS_BADGES[status] || "bg-slate-50 text-slate-700 border-slate-200";
};