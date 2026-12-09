// src/features/billing/billingSelectors.js

// Selects the entire invoices state ({ data, status, error })
export const selectInvoices = (state) => state.paymentAndBilling.invoices;

// Selects the entire invoice stats state ({ data, status, error })
export const selectInvoiceStats = (state) => state.paymentAndBilling.stats;


export const selectCreateInvoiceState = (state) => state.paymentAndBilling.create;

export const selectInvoiceReviewState = (state) => state.paymentAndBilling.review;
export const selectSendInvoiceState = (state) => state.paymentAndBilling.send;
export const selectBillingSettingsState = (state) => state.paymentAndBilling.settings;
export const selectInvoiceDetailState = (state) => state.paymentAndBilling.detail;
export const selectInvoiceActionState = (state) => state.paymentAndBilling.action;