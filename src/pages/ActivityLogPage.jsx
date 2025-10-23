import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { fetchActivityLogs } from "../api";

export default function ActivityLogPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const loadLogs = async () => {
      const data = await fetchActivityLogs();
      setLogs(data);
    };
    loadLogs();
  }, []);

  return (
    <div>
      <h2>Activity Logs</h2>
      <DataTable value={logs} paginator rows={10}>
        <Column field="action" header="Action" />
        <Column field="entity" header="Entity" />
        <Column field="entityId" header="Entity ID" />
        <Column field="userId" header="User ID" />
        <Column field="createdAt" header="Date/Time" />
      </DataTable>
    </div>
  );
}
