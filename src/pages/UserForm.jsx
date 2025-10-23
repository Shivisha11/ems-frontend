import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";
import { logActivity } from "../utils/activityLog";

export default function UserForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState({ name: "", email: "", role: "Viewer" });
  const roles = ["Admin","Staff","Viewer"];

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("users") || "[]");
    setUsers(stored);
    if(id) {
      const editUser = stored.find(u => u.id === id);
      if(editUser) setUser(editUser);
    }
  }, [id]);

  const handleSave = () => {
    let updatedUsers;
    if(id) {
      updatedUsers = users.map(u => u.id === id ? user : u);
      logActivity("Edit", "User", id, user);
    } else {
      user.id = Date.now().toString();
      updatedUsers = [...users, user];
      logActivity("Create", "User", user.id, user);
    }
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    navigate("/users");
  };

  return (
    <div className="flex flex-column gap-3">
      <h2>{id ? "Edit User" : "Create User"}</h2>
      <InputText placeholder="Name" value={user.name} onChange={(e)=>setUser({...user,name:e.target.value})} />
      <InputText placeholder="Email" value={user.email} onChange={(e)=>setUser({...user,email:e.target.value})} />
      <Dropdown options={roles} value={user.role} onChange={(e)=>setUser({...user,role:e.value})} placeholder="Select Role" />
      <Button label="Save" onClick={handleSave} />
    </div>
  );
}
