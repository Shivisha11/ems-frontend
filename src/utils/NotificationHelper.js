export const notifyUser = (title, message, type = "info") => {
  const notifications = JSON.parse(localStorage.getItem("notifications") || "[]");
  notifications.unshift({ id: Date.now().toString(), title, message, type, read: false, date: new Date().toISOString() });
  localStorage.setItem("notifications", JSON.stringify(notifications));

  if (Notification.permission === "granted") new Notification(title, { body: message });
  else if (Notification.permission !== "denied") Notification.requestPermission().then(p => { if (p === "granted") new Notification(title, { body: message }); });
};
