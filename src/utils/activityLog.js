export const logActivity = (action, entity, entityId, user) => {
  const logs = JSON.parse(localStorage.getItem("activityLogs") || "[]");
  logs.unshift({ id: Date.now().toString(), action, entity, entityId, user: user.name || user.email, date: new Date().toISOString() });
  localStorage.setItem("activityLogs", JSON.stringify(logs));
};
