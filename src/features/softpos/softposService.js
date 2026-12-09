import { request } from "../../services/apiClient";

export async function reviewSoftPosRoute(payload) {
  const response = await request("/vendor/softpos/review", {
    method: "POST",
    body: payload,
  });
  return response;
}

export async function activateSoftPosSession(payload) {
  const response = await request("/vendor/softpos/activate", {
    method: "POST",
    body: payload,
  });
  return response;
}

export async function simulateSoftPosTap(sessionId) {
  return request(`/vendor/softpos/${encodeURIComponent(sessionId)}/simulateTap`, {
    method: "POST",
    body: {},
  });
}
