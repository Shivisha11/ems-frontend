import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import UserList from "./pages/UserList";
import UserForm from "./pages/UserForm";
import EventList from "./pages/EventList";
import EventForm from "./pages/EventForm";
import BookingList from "./pages/BookingList";
import BookingForm from "./pages/BookingForm";
import CalendarPage from "./pages/CalendarPage";
import NotificationCenter from "./pages/NotificationCenter";
import EmailCenter from "./pages/EmailCenter";
import ActivityLogPage from "./pages/ActivityLogPage";
import RoleProtectedRoute from "./components/RoleProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          {/* Dashboard */}
          <Route path="/" element={<Dashboard />} />

          {/* Users */}
          <Route
            path="users"
            element={
              <RoleProtectedRoute roles={["Admin"]}>
                <UserList />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="users/create"
            element={
              <RoleProtectedRoute roles={["Admin"]}>
                <UserForm />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="users/edit/:id"
            element={
              <RoleProtectedRoute roles={["Admin"]}>
                <UserForm />
              </RoleProtectedRoute>
            }
          />

          {/* Events */}
          <Route
            path="events"
            element={
              <RoleProtectedRoute roles={["Admin", "Staff", "Viewer"]}>
                <EventList />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="events/create"
            element={
              <RoleProtectedRoute roles={["Admin", "Staff"]}>
                <EventForm />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="events/edit/:id"
            element={
              <RoleProtectedRoute roles={["Admin", "Staff"]}>
                <EventForm />
              </RoleProtectedRoute>
            }
          />

          {/* Bookings */}
          <Route
            path="bookings"
            element={
              <RoleProtectedRoute roles={["Admin", "Staff"]}>
                <BookingList />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="bookings/create"
            element={
              <RoleProtectedRoute roles={["Admin", "Staff"]}>
                <BookingForm />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="bookings/edit/:id"
            element={
              <RoleProtectedRoute roles={["Admin", "Staff"]}>
                <BookingForm />
              </RoleProtectedRoute>
            }
          />

          {/* Calendar */}
          <Route
            path="calendar"
            element={
              <RoleProtectedRoute roles={["Admin", "Staff", "Viewer"]}>
                <CalendarPage />
              </RoleProtectedRoute>
            }
          />

          {/* Notifications */}
          <Route
            path="notifications"
            element={
              <RoleProtectedRoute roles={["Admin", "Staff", "Viewer"]}>
                <NotificationCenter />
              </RoleProtectedRoute>
            }
          />

          {/* Emails */}
          <Route
            path="emails"
            element={
              <RoleProtectedRoute roles={["Admin", "Staff"]}>
                <EmailCenter />
              </RoleProtectedRoute>
            }
          />

          {/* Activity Logs */}
          <Route
            path="activity-logs"
            element={
              <RoleProtectedRoute roles={["Admin"]}>
                <ActivityLogPage />
              </RoleProtectedRoute>
            }
          />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
