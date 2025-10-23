import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ global: { value: null, matchMode: "contains" } });
  const navigate = useNavigate();

  useEffect(() => {
    setUsers(JSON.parse(localStorage.getItem("users") || "[]"));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      <div className="flex gap-2 mb-3">
        <InputText placeholder="Search" onInput={(e) => setFilters({ global: { value: e.target.value, matchMode: "contains" } })} />
        <Button label="Create User" onClick={() => navigate("/users/create")} />
      </div>
      <DataTable value={users} paginator rows={10} filters={filters} globalFilterFields={['name','email']}>
        <Column field="name" header="Name" sortable />
        <Column field="email" header="Email" sortable />
        <Column field="role" header="Role" sortable />
        <Column header="Actions" body={(row) => (
          <>
            <Button label="Edit" icon="pi pi-pencil" className="p-button-sm p-mr-2" onClick={() => navigate(`/users/edit/${row.id}`)} />
          </>
        )}/>
      </DataTable>
    </div>
  );
}
