import jsPDF from "jspdf";
import "jspdf-autotable";

export const exportCSV = (data, filename="data.csv") => {
  if(!data || data.length === 0) return;
  const headers = Object.keys(data[0]);
  const csv = [headers.join(",")].concat(data.map(row => headers.map(h => `"${row[h]}"`).join(","))).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = filename; link.click();
};

export const exportPDF = (data, filename="data.pdf") => {
  if(!data || data.length === 0) return;
  const doc = new jsPDF();
  doc.autoTable({ head: [Object.keys(data[0])], body: data.map(r => Object.values(r)) });
  doc.save(filename);
};
