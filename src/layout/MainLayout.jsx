import React, { useRef, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { Toast } from "primereact/toast";
import { checkEventReminders } from "../utils/eventReminder";

export default function MainLayout({ children }) {
  const toastRef = useRef(null);
  window.toastRef = toastRef; // global toast access

  // Event reminders check every minute
  useEffect(() => {
    const interval = setInterval(() => checkEventReminders(), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar always visible */}
      <div style={{ width: "250px", borderRight: "1px solid #ccc", padding: "1rem", background: "#f5f5f5" }}>
        <Sidebar />
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "1rem" }}>
        <header style={{ marginBottom: "1rem", borderBottom: "1px solid #ddd", paddingBottom: "0.5rem" }}>
          <h1>Event Management System</h1>
        </header>
        <main>{children}</main>
      </div>

      {/* Toast notifications */}
      <Toast ref={toastRef} />
    </div>
  );
}
