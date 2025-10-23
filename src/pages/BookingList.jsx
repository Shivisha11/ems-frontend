import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";
import { fetchBookings, deleteBooking } from "../api";

export default function BookingList() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  const loadBookings = async () => {
    const data = await fetchBookings();
    setBookings(data);
  };

  useEffect(() => { loadBookings(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this booking?")) {
      await deleteBooking(id);
      loadBookings();
      if (window.toastRef) {
        window.toastRef.current.show({ severity: "warn", summary: "Booking Deleted", detail: "Booking removed.", life: 3000 });
      }
    }
  };

  const actionBodyTemplate = (rowData) => (
    <div className="flex gap-2">
      <Button label="Edit" icon="pi pi-pencil" className="p-button-sm p-button-warning" onClick={() => navigate(`/bookings/edit/${rowData.id}`)} />
      <Button label="Delete" icon="pi pi-trash" className="p-button-sm p-button-danger" onClick={() => handleDelete(rowData.id)} />
    </div>
  );

  return (
    <div>
      <h2>Bookings</h2>
      <Button label="Add Booking" icon="pi pi-plus" className="p-button-success mb-2" onClick={() => navigate("/bookings/create")} />
      <DataTable value={bookings} paginator rows={10}>
        <Column field="userId" header="User ID" sortable />
        <Column field="eventId" header="Event ID" sortable />
        <Column field="status" header="Status" />
        <Column header="Actions" body={actionBodyTemplate} />
      </DataTable>
    </div>
  );
}
