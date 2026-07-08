const BASE_URL = "http://localhost:4000/api/notifications";

export async function fetchNotifications({ page = 1, pageSize = 5, type } = {}) {
  const params = new URLSearchParams({ page, pageSize });
  if (type && type !== "All") params.set("type", type);

  const res = await fetch(`${BASE_URL}?${params}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch notifications: ${res.status}`);
  }
  const data = await res.json();
  
  return data;
}