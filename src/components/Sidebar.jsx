import React from "react";
import { Button } from "primereact/button";
import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get current user from localStorage
  let currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

  // If no user set, use default Admin for testing
  if (!currentUser.role) {
    currentUser = { name: "Admin User", email: "admin@test.com", role: "Admin" };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }

  const menuItems = [
    { label: "Dashboard", icon: "pi pi-home", path: "/" },
    { label: "Events", icon: "pi pi-calendar", path: "/events", roles: ["Admin","Staff","Viewer"] },
    { label: "Bookings", icon: "pi pi-book", path: "/bookings", roles: ["Admin","Staff"] },
    { label: "Users", icon: "pi pi-users", path: "/users", roles: ["Admin"] },
    { label: "Calendar", icon: "pi pi-calendar-plus", path: "/calendar", roles: ["Admin","Staff","Viewer"] },
    { label: "Notifications", icon: "pi pi-bell", path: "/notifications", roles: ["Admin","Staff","Viewer"] },
    { label: "Emails", icon: "pi pi-envelope", path: "/emails", roles: ["Admin","Staff"] },
    { label: "Activity Logs", icon: "pi pi-list", path: "/activity-logs", roles: ["Admin"] },
  ];

  // Filter menu by role; fallback: show all if role missing
  const allowedMenu = menuItems.filter(
    (item) =>
      !item.roles || !currentUser.role || item.roles.includes(currentUser.role)
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      {allowedMenu.map((item) => (
        <Button
          key={item.label}
          label={item.label}
          icon={item.icon}
          className={`p-button-raised p-button-rounded ${
            location.pathname === item.path ? "p-button-warning" : "p-button-info"
          }`}
          style={{ justifyContent: "flex-start", textAlign: "left" }}
          onClick={() => navigate(item.path)}
        />
      ))}
    </div>
  );
}
