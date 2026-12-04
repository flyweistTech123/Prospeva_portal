import { request } from "../../services/apiClient";

export async function fetchSmartRoute() {
  const response = await request("/vendor/financial/smartRoute");
  return response.data;
}

export async function fetchFinancialOverview() {
  const response = await request("/vendor/financial/overview");
  return response.data;
}

export async function fetchMoveFundsOptions() {
  const response = await request("/vendor/financial/moveFunds/options");
  return response.data;
}
