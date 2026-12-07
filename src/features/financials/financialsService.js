import { request } from "../../services/apiClient";

export async function fetchSmartRoute() {
  const response = await request("/vendor/financial/smartRoute");
  return response.data;
}

export async function quoteSmartRoute(payload) {
  const response = await request("/vendor/financial/smartRoute/quote", {
    method: "POST",
    body: payload,
  });
  return response.data;
}

export async function fetchFinancialOverview() {
  const response = await request("/vendor/financial/overview");
  return response.data;
}

export async function fetchFinancialModuleSummary() {
  const response = await request("/vendor/portal/module/financialOperations");
  return response.data;
}

export async function fetchFinancialModuleRecords() {
  const response = await request("/vendor/portal/module/financialOperations/records");
  return response.data;
}

export async function fetchMoveFundsOptions() {
  const response = await request("/vendor/financial/moveFunds/options");
  return response.data;
}

export async function reviewFundsTransfer(workflow, payload) {
  const endpoint =
    workflow === "withdrawFunds"
      ? "/vendor/financial/withdrawFunds/review"
      : "/vendor/financial/moveFunds/review";
  const response = await request(endpoint, {
    method: "POST",
    body: payload,
  });
  return response.data;
}

export async function submitFundsTransfer(workflow, payload) {
  const endpoint =
    workflow === "withdrawFunds"
      ? "/vendor/financial/withdrawFunds"
      : "/vendor/financial/moveFunds";
  const response = await request(endpoint, {
    method: "POST",
    body: payload,
  });
  return response.data;
}
