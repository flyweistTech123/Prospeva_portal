// src/features/financing/financingSelectors.js

export const selectFinancingOverview = (state) => state.financing.overview;
export const selectFinancingLenders = (state) => state.financing.lenders;
export const selectFinancingRequests = (state) => state.financing.requests;
export const selectFinancingOffers = (state) => state.financing.offers;
export const selectFinancingEvidence = (state) => state.financing.evidence;
export const selectFinancingServicing = (state) => state.financing.servicing;
export const selectFinancingAttention = (state) => state.financing.attention;
export const selectFinancingActionStatus = (state) => state.financing.actionStatus;