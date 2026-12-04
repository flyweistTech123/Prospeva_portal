// src/api/portalApi.js
const BASE_URL = "https://mr-prospera-backend-kza5.onrender.com";

function authHeaders() {
  // ⚠️ Make sure this key matches what your login flow writes.
  const token =
    localStorage.getItem("accessToken") ||
    localStorage.getItem("token") ||
    sessionStorage.getItem("accessToken");

  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
      ...(options.headers || {}),
    },
    ...options,
  });

  if (res.status === 401 || res.status === 403) {
    // Clear stale token and bounce to login
    localStorage.removeItem("accessToken");
    throw new Error("Please log in to continue.");
  }
  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`);
  }
  return res.json();
}

export async function fetchSession() {
  const json = await request("/api/v1/vendor/portal/session");
  return json.data;
}

export async function fetchOverview() {
  const json = await request("/api/v1/vendor/portal/overview");
  return json.data;
}
export async function fetchSmartRoute() {
  const json = await request("/api/v1/vendor/financial/smartRoute");
  return json.data;
}