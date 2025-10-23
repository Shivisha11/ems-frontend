import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";
import { fetchEvents, deleteEvent } from "../api";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  const loadEvents = async () => {
    const data = await fetchEvents();
    setEvents(data);
  };

  useEffect(() => { loadEvents(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this event? Related bookings will also be removed.")) {
      await deleteEvent(id);
      loadEvents();
      if (window.toastRef) {
        window.toastRef.current.show({ severity: "warn", summary: "Event Deleted", detail: "Event and related bookings removed.", life: 3000 });
      }
    }
  };

  const actionBodyTemplate = (rowData) => (
    <div className="flex gap-2">
      <Button label="Edit" icon="pi pi-pencil" className="p-button-sm p-button-warning" onClick={() => navigate(`/events/edit/${rowData.id}`)} />
      <Button label="Delete" icon="pi pi-trash" className="p-button-sm p-button-danger" onClick={() => handleDelete(rowData.id)} />
    </div>
  );

  return (
    <div>
      <h2>Events</h2>
      <Button label="Add Event" icon="pi pi-plus" className="p-button-success mb-2" onClick={() => navigate("/events/create")} />
      <DataTable value={events} paginator rows={10}>
        <Column field="title" header="Title" sortable />
        <Column field="description" header="Description" />
        <Column field="date" header="Date" />
        <Column header="Actions" body={actionBodyTemplate} />
      </DataTable>
    </div>
  );
}
