import { notifyUser } from "./NotificationHelper";
import { sendEmailNotification } from "./emailNotification";

export const checkEventReminders = () => {
  const events = JSON.parse(localStorage.getItem("events") || "[]");
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const now = new Date();

  events.forEach(event => {
    if (!event.reminderMinutes || !currentUser.email) return;
    const eventDate = new Date(event.date);
    const reminderTime = new Date(eventDate.getTime() - event.reminderMinutes * 60000);

    if(now >= reminderTime && now < new Date(reminderTime.getTime()+60000) && !event._reminded) {
      notifyUser("Event Reminder", `${event.title} starts at ${eventDate.toLocaleString()}`);
      sendEmailNotification(currentUser.email, `Reminder: ${event.title}`, `Your event "${event.title}" is starting at ${eventDate.toLocaleString()}.`);
      event._reminded = true;
    }
  });

  localStorage.setItem("events", JSON.stringify(events));
};
