export const sendEmailNotification = (userEmail, subject, message) => {
  const emails = JSON.parse(localStorage.getItem("emails") || "[]");
  emails.unshift({ id: Date.now().toString(), to: userEmail, subject, message, date: new Date().toISOString(), read: false });
  localStorage.setItem("emails", JSON.stringify(emails));

  if (window.toastRef) window.toastRef.show({ severity: "info", summary: `Email sent to ${userEmail}`, detail: subject, life: 6000 });
};
