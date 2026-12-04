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
