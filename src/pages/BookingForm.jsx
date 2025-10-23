import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { fetchBookings, createBooking, updateBooking, fetchEvents } from "../api";

export default function BookingForm() {
  const { id } = useParams();
  const [userId, setUserId] = useState("");
  const [eventId, setEventId] = useState("");
  const [status, setStatus] = useState("Pending");
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  // Load events for dropdown
  useEffect(() => {
    fetchEvents().then(setEvents);
  }, []);

  // Load booking if editing
  useEffect(() => {
    if (id) {
      fetchBookings().then(bookings => {
        const booking = bookings.find(b => b.id === parseInt(id));
        if (booking) {
          setUserId(booking.userId);
          setEventId(booking.eventId);
          setStatus(booking.status);
        }
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const bookingData = { userId, eventId, status };
    if (id) {
      await updateBooking(id, bookingData);
      if (window.toastRef) {
        window.toastRef.current.show({ severity: "success", summary: "Booking Updated", detail: "Booking updated successfully", life: 3000 });
      }
    } else {
      await createBooking(bookingData);
      if (window.toastRef) {
        window.toastRef.current.show({ severity: "success", summary: "Booking Created", detail: "Booking created successfully", life: 3000 });
      }
    }
    navigate("/bookings");
  };

  return (
    <div>
      <h2>{id ? "Edit Booking" : "Add Booking"}</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md">
        <label>User ID</label>
        <InputText value={userId} onChange={(e) => setUserId(e.target.value)} required />

        <label>Event</label>
        <Dropdown
          value={eventId}
          options={events.map(e => ({ label: e.title, value: e.id }))}
          onChange={(e) => setEventId(e.value)}
          placeholder="Select Event"
          required
        />

        <label>Status</label>
        <Dropdown
          value={status}
          options={["Pending","Confirmed","Cancelled"].map(s => ({ label: s, value: s }))}
          onChange={(e) => setStatus(e.value)}
        />

        <Button type="submit" label={id ? "Update Booking" : "Create Booking"} className="p-button-success mt-2" />
      </form>
    </div>
  );
}
