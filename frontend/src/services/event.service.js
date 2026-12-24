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

export const getEvents = (search = "") =>
  request(`/events${search ? `?search=${encodeURIComponent(search)}` : ""}`);
export const addEvent = (event) =>
  request("/events", { method: "POST", body: JSON.stringify(event) });
export const removeEvent = (id) =>
  request(`/events/${id}`, { method: "DELETE" });
export const getDashboard = () => request("/dashboard");
