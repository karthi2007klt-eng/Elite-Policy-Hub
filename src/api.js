const BASE_URL = "http://localhost:8000";

export async function loginUser(username, password) {
  const res = await fetch(`${BASE_URL}/api/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) throw new Error("Invalid username or password");
  const data = await res.json();
  localStorage.setItem("access_token", data.access);
  localStorage.setItem("refresh_token", data.refresh);
  return data;
}

export async function registerUser(username, email, password) {
  const res = await fetch(`${BASE_URL}/api/accounts/api/register/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Registration failed");
  return data;
}

export async function getMe() {
  const token = localStorage.getItem("access_token");
  const res = await fetch(`${BASE_URL}/api/accounts/api/me/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Not authenticated");
  return res.json();
}

export function logout() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
}

export async function getPolicies() {
  const token = localStorage.getItem("access_token");
  const res = await fetch(`${BASE_URL}/api/claims/policies/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to load policies");
  return res.json();
}

export async function getClaims() {
  const token = localStorage.getItem("access_token");
  const res = await fetch(`${BASE_URL}/api/claims/claims/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to load claims");
  return res.json();
}
