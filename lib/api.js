const TOKEN_KEY = "game_token";
const USERNAME_KEY = "game_username";

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getUsername() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(USERNAME_KEY);
}

export function saveLogin(token, username) {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem(TOKEN_KEY, token);
  if (username) localStorage.setItem(USERNAME_KEY, username);
}

export function logout() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USERNAME_KEY);
}

export async function callApi(path, method = "GET", body = null) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5254";
  const url = `${baseUrl}${path}`;

  const headers = {
    "Content-Type": "application/json",
  };

  const token = getToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers,
  };

  if (body !== null && body !== undefined) {
    options.body = JSON.stringify(body);
  }

  let res;
  try {
    res = await fetch(url, options);
  } catch (err) {
    const error = new Error("Không kết nối được máy chủ API. Hãy kiểm tra BE đã chạy chưa.");
    error.status = 0;
    throw error;
  }

  if (res.status === 204) {
    return null;
  }

  let data = null;
  const contentType = res.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    try {
      data = await res.json();
    } catch (e) {
      data = null;
    }
  }

  if (res.ok) {
    return data;
  }

  if (res.status === 401) {
    const error = new Error("Phiên đăng nhập hết hạn, hãy đăng nhập lại.");
    error.status = 401;
    throw error;
  }

  let errorMessage = `Lỗi ${res.status}`;
  if (data) {
    if (data.message) {
      errorMessage = data.message;
    } else if (data.title) {
      errorMessage = data.title;
    } else if (data.errors) {
      const errorKeys = Object.keys(data.errors);
      if (errorKeys.length > 0) {
        const firstErr = data.errors[errorKeys[0]];
        if (Array.isArray(firstErr) && firstErr.length > 0) {
          errorMessage = firstErr[0];
        } else if (typeof firstErr === "string") {
          errorMessage = firstErr;
        }
      }
    }
  } else {
    try {
      const text = await res.text();
      if (text) errorMessage = text;
    } catch (e) {}
  }

  const error = new Error(errorMessage);
  error.status = res.status;
  error.data = data;
  throw error;
}
