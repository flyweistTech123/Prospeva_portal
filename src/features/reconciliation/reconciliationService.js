import { request } from "../../services/apiClient";

export async function fetchReconciliationSummary() {
  const response = await request("/vendor/reconciliation/summary");
  return response.data;
}

export async function fetchReconciliationExceptions(status = "Open") {
  const query = status === "All" ? "" : `?status=${encodeURIComponent(status)}`;
  const response = await request(`/vendor/reconciliation/exceptions${query}`);
  return response.data;
}

export async function fetchReconciliationException(id) {
  const response = await request(`/vendor/reconciliation/exceptions/${encodeURIComponent(id)}`);
  return response.data;
}

export async function fetchLedgerTransactions(currency) {
  const query = new URLSearchParams({ currency, limit: "20" });
  const response = await request(`/vendor/transactions?${query.toString()}`);
  return response.data;
}

export async function matchReconciliationException(id, payload) {
  const response = await request(
    `/vendor/reconciliation/exceptions/${encodeURIComponent(id)}/match`,
    { method: "PUT", body: payload },
  );
  return response.data;
}

export async function reopenReconciliationException(id, reason) {
  const response = await request(
    `/vendor/reconciliation/exceptions/${encodeURIComponent(id)}/reopen`,
    { method: "PUT", body: { reason } },
  );
  return response.data;
}

export async function importReconciliationStatement(payload) {
  const response = await request("/vendor/reconciliation/import", {
    method: "POST",
    body: payload,
  });
  return response.data;
}

export async function fetchReconciliationImports() {
  const response = await request("/vendor/reconciliation/imports");
  return response.data;
}

export async function fetchReconciliationRecords() {
  const response = await request("/vendor/portal/module/reconciliation/records");
  return response.data;
}

export async function actOnReconciliationRecord(id, payload) {
  const response = await request(
    `/vendor/portal/module/reconciliation/records/${encodeURIComponent(id)}/action`,
    { method: "POST", body: payload },
  );
  return response.data;
}
