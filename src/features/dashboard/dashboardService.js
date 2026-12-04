import { request } from "../../services/apiClient";

export async function fetchDashboardSession() {
  const response = await request("/vendor/portal/session");
  return response.data;
}

export async function fetchDashboardOverview() {
  const response = await request("/vendor/portal/overview");
  return response.data;
}
