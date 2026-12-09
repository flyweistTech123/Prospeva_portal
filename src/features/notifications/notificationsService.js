import { request } from "../../services/apiClient";

export async function fetchNotifications() {
  const response = await request("/vendor/notifications");
  if (!Array.isArray(response?.data?.docs)) {
    throw new Error("The notifications response was invalid.");
  }
  return response.data.docs;
}

export async function markNotificationRead(id) {
  const response = await request(
    `/vendor/notifications/${encodeURIComponent(id)}/read`,
    { method: "PUT" },
  );
  return response.data;
}

export async function markAllNotificationsRead() {
  await request("/vendor/notifications/readAll", { method: "PUT" });
}

export async function fetchNotificationPreferences() {
  const response = await request("/vendor/notifications/preferences");
  return response.data;
}

export async function updateNotificationPreferences(preferences) {
  const response = await request("/vendor/notifications/preferences", {
    method: "PUT",
    body: preferences,
  });
  return response.data;
}
