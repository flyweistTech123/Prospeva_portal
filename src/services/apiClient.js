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

export function toApiError(error, fallbackMessage) {
  return {
    status: error?.status ?? null,
    message: error?.message || fallbackMessage,
  };
}
