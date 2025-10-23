import React, { useEffect, useState } from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { exportPDF, exportCSV } from "../utils/exportHelper";
import { checkEventReminders } from "../utils/eventReminder";

export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setEvents(JSON.parse(localStorage.getItem("events") || "[]"));
    setBookings(JSON.parse(localStorage.getItem("bookings") || "[]"));
    setUsers(JSON.parse(localStorage.getItem("users") || "[]"));

    const interval = setInterval(() => checkEventReminders(), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-wrap gap-4">
      <Card title="Users" className="flex-1">
        <h3>{users.length}</h3>
        <Button label="Export Users PDF" onClick={() => exportPDF(users, "users.pdf")} />
      </Card>
      <Card title="Events" className="flex-1">
        <h3>{events.length}</h3>
        <Button label="Export Events CSV" onClick={() => exportCSV(events, "events.csv")} />
      </Card>
      <Card title="Bookings" className="flex-1">
        <h3>{bookings.length}</h3>
        <Button label="Export Bookings PDF" onClick={() => exportPDF(bookings, "bookings.pdf")} />
      </Card>
    </div>
  );
}
