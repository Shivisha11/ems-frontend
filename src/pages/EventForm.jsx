import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { InputText } from "primereact/inputtext";
import { Calendar } from "primereact/calendar";
import { Button } from "primereact/button";
import { fetchEvents, createEvent, updateEvent } from "../api";

export default function EventForm() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(null);
  const navigate = useNavigate();

  // Load event if editing
  useEffect(() => {
    if (id) {
      fetchEvents().then(events => {
        const event = events.find(e => e.id === parseInt(id));
        if (event) {
          setTitle(event.title);
          setDescription(event.description);
          setDate(new Date(event.date));
        }
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const eventData = { title, description, date };
    if (id) {
      await updateEvent(id, eventData);
      if (window.toastRef) {
        window.toastRef.current.show({ severity: "success", summary: "Event Updated", detail: "Event updated successfully", life: 3000 });
      }
    } else {
      await createEvent(eventData);
      if (window.toastRef) {
        window.toastRef.current.show({ severity: "success", summary: "Event Created", detail: "Event created successfully", life: 3000 });
      }
    }
    navigate("/events");
  };

  return (
    <div>
      <h2>{id ? "Edit Event" : "Add Event"}</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md">
        <label>Title</label>
        <InputText value={title} onChange={(e) => setTitle(e.target.value)} required />

        <label>Description</label>
        <InputText value={description} onChange={(e) => setDescription(e.target.value)} required />

        <label>Date</label>
        <Calendar value={date} onChange={(e) => setDate(e.value)} showIcon required />

        <Button type="submit" label={id ? "Update Event" : "Create Event"} className="p-button-success mt-2" />
      </form>
    </div>
  );
}
