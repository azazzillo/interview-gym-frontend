const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

function getToken() {
  return localStorage.getItem("access_token");
}

async function request(endpoint, options = {}) {
  const token = getToken();

  const headers = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  // НЕ ставим Content-Type для FormData
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    window.location.href = "/login";
    return;
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || error.message || "Ошибка сервера");
  }

  return response.status === 204 ? null : response.json();
}

export const api = {
  get: (url) => request(url, { method: "GET" }),

  post: (url, body) => {
    if (body instanceof FormData) {
      return request(url, {
        method: "POST",
        body,
      });
    }

    return request(url, {
      method: "POST",
      body: JSON.stringify(body),
    });
  },

  put: (url, body) =>
    request(url, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  patch: (url, body) =>
    request(url, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),

  delete: (url) => request(url, { method: "DELETE" }),

  upload: (url, formData) =>
    request(url, {
      method: "POST",
      body: formData,
    }),
};

export default api;