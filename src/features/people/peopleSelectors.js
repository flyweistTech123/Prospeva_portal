// src/features/people/peopleSelectors.js
export const selectPeopleOverview = (state) => state.people.overview;
export const selectPeopleRecords = (state) => state.people.peopleRecords;
export const selectCustomers = (state) => state.people.customers;
export const selectSelectedCustomer = (state) => state.people.selectedCustomer; // 👈 ADDED
export const selectWallets = (state) => state.people.wallets;
export const selectAuditLog = (state) => state.people.audit;
export const selectPeopleActionStatus = (state) => state.people.actionStatus;
export const selectModuleSummary = (state) => state.people.moduleSummary;
export const selectRelatedRecords = (state) => state.people.relatedRecords;