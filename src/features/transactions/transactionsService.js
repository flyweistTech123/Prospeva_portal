import { downloadFile, request } from "../../services/apiClient";

export async function fetchTransactions(params) {
  const query = new URLSearchParams({
    search: params.search || "",
    status: params.status || "All",
    sort: params.sort || "date",
    page: String(params.page || 1),
    limit: String(params.limit || 5),
  });
  const response = await request(`/vendor/transactions?${query.toString()}`);
  return response.data;
}

export async function fetchTransactionDetails(id) {
  const response = await request(`/vendor/transactions/${encodeURIComponent(id)}`);
  return response.data;
}

export async function exportTransactions(status) {
  const query = new URLSearchParams({ status: status || "All" });
  await downloadFile(`/vendor/transactions/export?${query.toString()}`, "transactions.csv");
}
