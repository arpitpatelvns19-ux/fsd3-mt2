import { } from "./event.service.js";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed.");
  return data;
}

export const addRegistration = (registration) =>
  request("/registrations", { method: "POST", body: JSON.stringify(registration) });
export const getRegistrations = () => request("/registrations");
