const BASE_URL = "https://mr-prospera-backend-kza5.onrender.com/api/v1";

export async function request(path, options = {}) {
  const { body, headers: customHeaders, ...fetchOptions } = options;
  const token =
    localStorage.getItem("accessToken") ||
    localStorage.getItem("token") ||
    sessionStorage.getItem("accessToken");
  const headers = {
    ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...customHeaders,
  };

  const response = await fetch(`${BASE_URL}${path}`, {
    ...fetchOptions,
    headers,
    ...(body === undefined
      ? {}
      : { body: typeof body === "string" ? body : JSON.stringify(body) }),
  });
  const responseText = await response.text();
  let data = null;
  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch (error) {
      if (response.ok) {
        throw error;
      }
      data = { message: responseText };
    }
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("accessToken");
    }

    const error = new Error(
      data?.message ||
        (response.status === 401 || response.status === 403
          ? "Please log in to continue."
          : `Request failed (${response.status})`),
    );
    error.status = response.status;
    throw error;
  }

  return data;
}

export async function downloadFile(path, filename) {
  const token =
    localStorage.getItem("accessToken") ||
    localStorage.getItem("token") ||
    sessionStorage.getItem("accessToken");
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      Accept: "text/csv,application/octet-stream",
    },
  });

  if (!response.ok) {
    const text = await response.text();
    let message = text || `Request failed (${response.status})`;
    try {
      message = JSON.parse(text).message || message;
    } catch {
      // Keep the response text when the server does not return JSON.
    }
    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("accessToken");
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

export function toApiError(error, fallbackMessage) {
  return {
    status: error?.status ?? null,
    message: error?.message || fallbackMessage,
  };
}
