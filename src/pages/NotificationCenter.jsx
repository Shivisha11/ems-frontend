import React, { useState, useEffect } from "react";

export default function NotificationCenter(){
  const [notifications,setNotifications]=useState([]);

  useEffect(()=>setNotifications(JSON.parse(localStorage.getItem("notifications")||"[]")),[]);

  return (
    <div>
      <h2>Notifications</h2>
      <ul>
        {notifications.map(n=><li key={n.id}><b>{n.title}</b>: {n.message} ({new Date(n.date).toLocaleString()})</li>)}
      </ul>
    </div>
  );
}
