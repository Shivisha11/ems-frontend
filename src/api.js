const BASE_URL = "http://localhost:5000/api";

export const fetchEvents = async () => {
  const res = await fetch(`${BASE_URL}/events`);
  return await res.json();
};

export const createEvent = async (event) => {
  const res = await fetch(`${BASE_URL}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event),
  });
  return await res.json();
};

export const updateEvent = async (id, event) => {
  const res = await fetch(`${BASE_URL}/events/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event),
  });
  return await res.json();
};

export const deleteEvent = async (id) => {
  const res = await fetch(`${BASE_URL}/events/${id}`, { method: "DELETE" });
  return await res.json();
};

// Bookings
export const fetchBookings = async () => {
  const res = await fetch(`${BASE_URL}/bookings`);
  return await res.json();
};

export const createBooking = async (booking) => {
  const res = await fetch(`${BASE_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
  });
  return await res.json();
};

export const updateBooking = async (id, booking) => {
  const res = await fetch(`${BASE_URL}/bookings/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
  });
  return await res.json();
};

export const deleteBooking = async (id) => {
  const res = await fetch(`${BASE_URL}/bookings/${id}`, { method: "DELETE" });
  return await res.json();
};

// Activity Logs
export const fetchActivityLogs = async () => {
  const res = await fetch("http://localhost:5000/api/activity");
  return await res.json();
};
