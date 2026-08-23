/**
 * Converso API Client
 * JWT-based auth with automatic token refresh.
 * Talks to the Django REST Framework backend at https://www.resourcepool-pool.shop/api/v1/.
 */

function normalizeBaseUrl(value) {
  if (!value) return "";
  return String(value).replace(/\/+$/, "");
}

function joinApiUrl(base, path) {
  if (!path) return base;
  if (/^https?:\/\//i.test(path) || path.startsWith("data:")) return path;

  const cleanBase = normalizeBaseUrl(base);
  const cleanPath = path.startsWith("/") ? path : `/${path}`;

  if (!cleanBase) return cleanPath;

  if (cleanPath.startsWith("/api/") && cleanBase.endsWith("/api")) {
    return `${normalizeBaseUrl(cleanBase.replace(/\/api$/, ""))}${cleanPath}`;
  }

  return `${cleanBase}${cleanPath}`;
}

const API_BASE_URL = normalizeBaseUrl(
  process.env.NEXT_PUBLIC_API_URL || "https://www.resourcepool-pool.shop"
);

const TOKEN_KEY = "converso_access_token";
const REFRESH_KEY = "converso_refresh_token";

// ── Token storage helpers (browser-only) ──────────────────────────────

export function getAccessToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getRefreshToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_KEY);
}

export function setTokens(access, refresh) {
  if (typeof window === "undefined") return;
  if (access) localStorage.setItem(TOKEN_KEY, access);
  if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
}

export function clearTokens() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

// ── Core fetch wrapper ─────────────────────────────────────────────────

let isRefreshing = false;
let refreshPromise = null;

async function refreshAccessToken() {
  const refresh = getRefreshToken();
  if (!refresh) {
    clearTokens();
    return null;
  }

  const res = await fetch(joinApiUrl(API_BASE_URL, "/api/v1/auth/token/refresh/"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!res.ok) {
    clearTokens();
    return null;
  }

  const data = await res.json();
  setTokens(data.access, data.refresh || refresh);
  return data.access;
}

/**
 * Main API fetch function. Automatically:
 * - Attaches Authorization header if token exists
 * - Refreshes on 401 (once)
 * - Returns parsed JSON or throws
 */
export async function apiFetch(path, options = {}) {
  const url = joinApiUrl(API_BASE_URL, path);

  const headers = { ...options.headers };

  const token = getAccessToken();
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  if (options.body && !(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  let response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401 && !options._retry) {
    if (!isRefreshing) {
      isRefreshing = true;
      refreshPromise = refreshAccessToken().finally(() => {
        isRefreshing = false;
      });
    }

    const newToken = await refreshPromise;
    if (newToken) {
      headers.Authorization = `Bearer ${newToken}`;
      response = await fetch(url, {
        ...options,
        headers,
        _retry: true,
      });
    }
  }

  const contentType = response.headers.get("content-type") || "";

  if (response.status === 204) {
    return null;
  }

  if (contentType.includes("application/json")) {
  const data = await response.json();

  if (!response.ok) {
    let message = `Request failed with ${response.status}`;

    if (data && typeof data === "object" && !Array.isArray(data)) {
      const messages = [];

      Object.entries(data).forEach(([field, value]) => {
        if (Array.isArray(value)) {
          value.forEach((item) => {
            messages.push(
              field === "non_field_errors"
                ? String(item)
                : `${field}: ${String(item)}`
            );
          });
        } else if (typeof value === "string") {
          messages.push(
            field === "detail"
              ? value
              : `${field}: ${value}`
          );
        }
      });

      if (messages.length) {
        message = messages.join(" ");
      } else if (data.detail) {
        message = String(data.detail);
      } else if (data.message) {
        message = String(data.message);
      } else if (data.error) {
        message = String(data.error);
      }
    } else if (typeof data === "string" && data.trim()) {
      message = data;
    }

    const error = new Error(message);
    error.status = response.status;
    error.data = data;

    throw error;
  }

  return data;
}

if (!response.ok) {
  let errorData = null;

  try {
    errorData = await response.json();
  } catch {
    try {
      errorData = await response.text();
    } catch {}
  }

  let message = `Request failed with ${response.status}`;

  if (errorData && typeof errorData === "object") {
    const messages = [];

    Object.entries(errorData).forEach(([field, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => {
          messages.push(
            field === "non_field_errors"
              ? String(item)
              : `${field}: ${String(item)}`
          );
        });
      } else if (typeof value === "string") {
        messages.push(
          field === "detail"
            ? value
            : `${field}: ${value}`
        );
      }
    });

    if (messages.length) {
      message = messages.join(" ");
    } else if (errorData.detail) {
      message = String(errorData.detail);
    } else if (errorData.message) {
      message = String(errorData.message);
    } else if (errorData.error) {
      message = String(errorData.error);
    }
  } else if (typeof errorData === "string" && errorData.trim()) {
    message = errorData;
  }

  const error = new Error(message);
  error.status = response.status;
  error.data = errorData;

  throw error;
}

return response;
}
// ── XHR-based upload with progress ────────────────────────────────────

/**
 * Upload FormData via XHR with real upload progress reporting.
 */
// export function uploadWithProgress(path, formData, { onProgress } = {}) {
//   return new Promise((resolve, reject) => {
//     const url = joinApiUrl(API_BASE_URL, path);
//     const xhr = new XMLHttpRequest();

//     xhr.open("POST", url);

//     const token = getAccessToken();
//     if (token) {
//       xhr.setRequestHeader("Authorization", `Bearer ${token}`);
//     }

//     if (onProgress && xhr.upload) {
//       xhr.upload.onprogress = (e) => {
//         if (e.lengthComputable) {
//           onProgress(Math.round((e.loaded / e.total) * 100));
//         }
//       };
//     }

//     xhr.onload = () => {
//       let data = null;

//       try {
//         data = xhr.responseText
//           ? JSON.parse(xhr.responseText)
//           : null;
//       } catch {
//         data = xhr.responseText || null;
//       }

//       // ─────────────────────────────────────────────
//       // SUCCESS
//       // ─────────────────────────────────────────────
//       if (xhr.status >= 200 && xhr.status < 300) {
//         resolve(data);
//         return;
//       }

//       // ─────────────────────────────────────────────
//       // BACKEND ERROR MESSAGE
//       // ─────────────────────────────────────────────
//       let message = `Upload failed with ${xhr.status}`;

//       if (typeof data === "string") {
//         if (data.trim()) {
//           message = data;
//         }
//       } else if (data && typeof data === "object") {
//         const messages = [];

//         Object.entries(data).forEach(([field, value]) => {
//           if (Array.isArray(value)) {
//             value.forEach((item) => {
//               if (
//                 item !== null &&
//                 typeof item === "object"
//               ) {
//                 if (item.message) {
//                   messages.push(String(item.message));
//                 } else if (item.detail) {
//                   messages.push(String(item.detail));
//                 } else {
//                   messages.push(JSON.stringify(item));
//                 }
//               } else {
//                 messages.push(
//                   field === "non_field_errors"
//                     ? String(item)
//                     : `${field}: ${String(item)}`
//                 );
//               }
//             });
//           } else if (typeof value === "string") {
//             messages.push(
//               field === "detail"
//                 ? value
//                 : `${field}: ${value}`
//             );
//           } else if (
//             value !== null &&
//             typeof value === "object"
//           ) {
//             if (value.message) {
//               messages.push(String(value.message));
//             } else if (value.detail) {
//               messages.push(String(value.detail));
//             } else {
//               messages.push(
//                 `${field}: ${JSON.stringify(value)}`
//               );
//             }
//           } else if (
//             value !== null &&
//             value !== undefined
//           ) {
//             messages.push(
//               field === "detail"
//                 ? String(value)
//                 : `${field}: ${String(value)}`
//             );
//           }
//         });

//         if (messages.length > 0) {
//           message = messages.join(" ");
//         } else if (data.detail) {
//           message = String(data.detail);
//         } else if (data.message) {
//           message = String(data.message);
//         } else if (data.error) {
//           message =
//             typeof data.error === "string"
//               ? data.error
//               : JSON.stringify(data.error);
//         }
//       }

//       const error = new Error(message);
//       error.status = xhr.status;
//       error.data = data;

//       reject(error);
//     };

//     xhr.onerror = () => {
//       const error = new Error(
//         "Network error during upload."
//       );

//       error.status = 0;
//       error.data = null;

//       reject(error);
//     };

//     xhr.ontimeout = () => {
//       const error = new Error(
//         "Upload request timed out."
//       );

//       error.status = 408;
//       error.data = null;

//       reject(error);
//     };

//     xhr.send(formData);
//   });
// }


// ── Convenience methods ────────────────────────────────────────────────



function extractUploadErrorMessage(data, status) {
  if (!data) {
    return `Upload failed with ${status}`;
  }

  // Plain string
  if (typeof data === "string") {
    return data.trim() || `Upload failed with ${status}`;
  }

  if (typeof data !== "object" || Array.isArray(data)) {
    return `Upload failed with ${status}`;
  }

  const messages = [];

  const addMessage = (message) => {
    if (
      message !== null &&
      message !== undefined &&
      String(message).trim()
    ) {
      messages.push(String(message).trim());
    }
  };

  // --------------------------------------------------
  // Backend wrapper
  // {
  //   success: false,
  //   message: "...",
  //   error: {
  //     code: "...",
  //     message: "...",
  //     details: {...}
  //   }
  // }
  // --------------------------------------------------

  if (typeof data.message === "string") {
    addMessage(data.message);
  }

  if (typeof data.detail === "string") {
    addMessage(data.detail);
  }

  if (typeof data.error === "string") {
    addMessage(data.error);
  }

  // --------------------------------------------------
  // Nested backend error object
  // --------------------------------------------------

  if (
    data.error &&
    typeof data.error === "object" &&
    !Array.isArray(data.error)
  ) {
    if (typeof data.error.message === "string") {
      addMessage(data.error.message);
    }

    if (typeof data.error.detail === "string") {
      addMessage(data.error.detail);
    }

    // IMPORTANT:
    // Backend validation errors are here:
    //
    // error.details = {
    //   text: ["This field is required."]
    // }
    //
    if (
      data.error.details &&
      typeof data.error.details === "object" &&
      !Array.isArray(data.error.details)
    ) {
      Object.entries(data.error.details).forEach(
        ([field, value]) => {
          if (Array.isArray(value)) {
            value.forEach((item) => {
              if (
                item !== null &&
                typeof item === "object"
              ) {
                if (item.message) {
                  addMessage(
                    `${field}: ${item.message}`
                  );
                } else if (item.detail) {
                  addMessage(
                    `${field}: ${item.detail}`
                  );
                } else {
                  addMessage(
                    `${field}: ${JSON.stringify(item)}`
                  );
                }
              } else {
                addMessage(
                  field === "non_field_errors"
                    ? String(item)
                    : `${field}: ${String(item)}`
                );
              }
            });
          } else if (
            value !== null &&
            typeof value === "object"
          ) {
            if (value.message) {
              addMessage(
                `${field}: ${value.message}`
              );
            } else if (value.detail) {
              addMessage(
                `${field}: ${value.detail}`
              );
            } else {
              addMessage(
                `${field}: ${JSON.stringify(value)}`
              );
            }
          } else {
            addMessage(
              field === "non_field_errors"
                ? String(value)
                : `${field}: ${String(value)}`
            );
          }
        }
      );
    }
  }

  // --------------------------------------------------
  // Standard DRF validation:
  // {
  //   text: ["This field is required."]
  // }
  // --------------------------------------------------

  Object.entries(data).forEach(([field, value]) => {
    if (
      field === "success" ||
      field === "message" ||
      field === "detail" ||
      field === "error"
    ) {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (
          item !== null &&
          typeof item === "object"
        ) {
          if (item.message) {
            addMessage(
              `${field}: ${item.message}`
            );
          } else if (item.detail) {
            addMessage(
              `${field}: ${item.detail}`
            );
          }
        } else {
          addMessage(
            field === "non_field_errors"
              ? String(item)
              : `${field}: ${String(item)}`
          );
        }
      });
    } else if (typeof value === "string") {
      addMessage(
        field === "non_field_errors"
          ? value
          : `${field}: ${value}`
      );
    }
  });

  if (messages.length > 0) {
    return [...new Set(messages)].join(" ");
  }

  return `Upload failed with ${status}`;
}

export function uploadWithProgress(
  path,
  formData,
  { onProgress } = {}
) {
  return new Promise((resolve, reject) => {
    const url = joinApiUrl(API_BASE_URL, path);
    const xhr = new XMLHttpRequest();

    xhr.open("POST", url);

    const token = getAccessToken();

    if (token) {
      xhr.setRequestHeader(
        "Authorization",
        `Bearer ${token}`
      );
    }

    if (onProgress && xhr.upload) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          onProgress(
            Math.round(
              (event.loaded / event.total) * 100
            )
          );
        }
      };
    }

    xhr.onload = () => {
      const status = xhr.status;

      let data = null;

      try {
        data = xhr.responseText
          ? JSON.parse(xhr.responseText)
          : null;
      } catch {
        data = xhr.responseText || null;
      }

      console.log(
        "========== UPLOAD RESPONSE =========="
      );
      console.log("STATUS:", status);
      console.log(
        "RAW RESPONSE:",
        xhr.responseText
      );
      console.log(
        "PARSED RESPONSE:",
        data
      );
      console.log(
        "====================================="
      );

      // --------------------------------------------------
      // HTTP SUCCESS
      // --------------------------------------------------

      if (status >= 200 && status < 300) {
        // Backend may return HTTP 200/201
        // with success:false
        if (
          data &&
          typeof data === "object" &&
          data.success === false
        ) {
          const message =
            extractUploadErrorMessage(
              data,
              status
            );

          const error = new Error(message);
          error.status = status;
          error.data = data;

          reject(error);
          return;
        }

        resolve(data);
        return;
      }

      // --------------------------------------------------
      // HTTP ERROR
      // --------------------------------------------------

      const message =
        extractUploadErrorMessage(
          data,
          status
        );

      const error = new Error(message);

      error.status = status;
      error.data = data;

      reject(error);
    };

    xhr.onerror = () => {
      const error = new Error(
        "Network error during upload."
      );

      error.status = 0;
      error.data = null;

      reject(error);
    };

    xhr.ontimeout = () => {
      const error = new Error(
        "Upload request timed out. Please try again."
      );

      error.status = 408;
      error.data = null;

      reject(error);
    };

    xhr.send(formData);
  });
}
export const api = {
  get: (path, options = {}) => apiFetch(path, { ...options, method: "GET" }),
  post: (path, body, options = {}) =>
    apiFetch(path, {
      ...options,
      method: "POST",
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  patch: (path, body, options = {}) =>
    apiFetch(path, {
      ...options,
      method: "PATCH",
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  put: (path, body, options = {}) =>
    apiFetch(path, {
      ...options,
      method: "PUT",
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  delete: (path, options = {}) => apiFetch(path, { ...options, method: "DELETE" }),
  formData: (path, formData, method = "POST", options = {}) =>
    apiFetch(path, { ...options, method, body: formData }),
  raw: apiFetch,
  uploadWithProgress,
  baseUrl: API_BASE_URL,
};

export { API_BASE_URL, joinApiUrl, normalizeBaseUrl };
