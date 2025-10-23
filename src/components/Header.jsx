import React from "react";
import { Avatar } from "primereact/avatar";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";

export default function Header({ onToggleSidebar }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <header className="flex align-items-center justify-content-between px-4 py-2 shadow-2 surface-0">
      <div className="flex align-items-center gap-3">
        <Button icon="pi pi-bars" className="p-button-text p-button-rounded" onClick={onToggleSidebar} />
        <h2 className="m-0 text-primary">Event Management System</h2>
      </div>

      <div className="flex align-items-center gap-3">
        <span className="p-input-icon-left">
          <i className="pi pi-search" />
          <InputText placeholder="Search..." />
        </span>

        <Button
          icon="pi pi-sign-out"
          className="p-button-rounded p-button-text p-button-danger"
          tooltip="Logout"
          onClick={handleLogout}
        />

        <Avatar label="R" shape="circle" />
      </div>
    </header>
  );
}
