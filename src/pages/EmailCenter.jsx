import React,{useState,useEffect} from "react";

export default function EmailCenter(){
  const [emails,setEmails]=useState([]);
  useEffect(()=>setEmails(JSON.parse(localStorage.getItem("emails")||"[]")),[]);
  return (
    <div>
      <h2>Sent Emails</h2>
      <ul>
        {emails.map(e=><li key={e.id}><b>To:</b> {e.to} <b>Subject:</b> {e.subject} <b>Date:</b> {new Date(e.date).toLocaleString()}</li>)}
      </ul>
    </div>
  );
}
