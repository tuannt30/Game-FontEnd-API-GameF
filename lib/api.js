const TOKEN_KEY = "game_token";
const USERNAME_KEY = "game_username";
const ROLE_KEY = "game_role";

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getUsername() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(USERNAME_KEY);
}

export function getRole() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ROLE_KEY);
}

export function saveLogin(token, username, role) {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem(TOKEN_KEY, token);
  if (username) localStorage.setItem(USERNAME_KEY, username);
  if (role) localStorage.setItem(ROLE_KEY, role);
}

export function logout() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USERNAME_KEY);
  localStorage.removeItem(ROLE_KEY);
}

export async function callApi(path, method = "GET", body = null) {
  const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");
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
    const error = new Error("Không kết nối được máy chủ API.");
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
    const error = new Error("Phiên đăng nhập hết hạn.");
    error.status = 401;
    throw error;
  }
  
  if (res.status === 403) {
    const error = new Error("Bạn không có quyền thực hiện thao tác này.");
    error.status = 403;
    throw error;
  }

  let errorMessage = `Lỗi ${res.status}`;
  if (data && data.message) {
    errorMessage = data.message;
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
