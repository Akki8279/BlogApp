// src/api.js

// Base URL from Vite environment variable or fallback
const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Get Authorization header if token exists
function authHeader() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Simple fetch wrapper
async function request(path, { method = "GET", body, auth = false } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(auth ? authHeader() : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `Error ${res.status}`);
  }

  return data;
}

// Exported API functions
export const api = {
  // Auth
  register: (payload) => request("/auth/register", { method: "POST", body: payload }),
  login: (payload) => request("/auth/login", { method: "POST", body: payload }),
  me: () => request("/auth/me", { auth: true }),

  // Posts
  getPosts: () => request("/posts"), // renamed from listPosts for consistency
  getPost: (id) => request(`/posts/${id}`),
  createPost: (payload) => request("/posts", { method: "POST", body: payload, auth: true }),
  updatePost: (id, payload) => request(`/posts/${id}`, { method: "PUT", body: payload, auth: true }),
  deletePost: (id) => request(`/posts/${id}`, { method: "DELETE", auth: true }),
  myPosts: () => request("/posts/user/me/list", { auth: true }),
};
