import { request } from "../../services/apiClient";

export function loginVendorRequest(credentials) {
  return request("/vendor/signin", {
    method: "POST",
    body: credentials,
  });
}

export function registerVendorRequest(registration) {
  return request("/vendor/registration", {
    method: "POST",
    body: registration,
  });
}

export async function fetchVendorProfile() {
  const response = await request("/vendor/me");
  if (!response?.data || typeof response.data !== "object") {
    throw new Error("The profile response was invalid.");
  }
  return response.data;
}

export async function fetchVendorWorkspaces() {
  const response = await request("/vendor/workspaces");
  if (!Array.isArray(response?.data)) {
    throw new Error("The workspaces response was invalid.");
  }
  return response.data;
}

export function logoutVendorRequest() {
  return request("/vendor/signout", { method: "POST" });
}

export function requestPasswordReset(email) {
  return request("/vendor/forgetPassword", {
    method: "POST",
    body: { email },
  });
}

export function verifyPasswordResetOtp({ email, otp }) {
  return request("/vendor/forgotVerifyOtp", {
    method: "POST",
    body: { email, otp },
  });
}

export function changeVendorPassword(vendorUserId, payload) {
  return request(`/vendor/changePassword/${encodeURIComponent(vendorUserId)}`, {
    method: "PUT",
    body: payload,
  });
}
