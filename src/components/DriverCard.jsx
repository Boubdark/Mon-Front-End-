import React from "react";
import { FaTrash, FaEdit } from "react-icons/fa";

export default function DriverCard({ driver, onDelete, onEdit }) {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: "10px",
        padding: "15px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <strong>Nom:</strong> {driver.nom || "Inconnu"} <br />
        <strong>Email:</strong> {driver.email}
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={onEdit}
          style={{ border: "none", background: "transparent", cursor: "pointer", color: "#3498db", fontSize: "18px" }}
        >
          <FaEdit />
        </button>
        <button
          onClick={onDelete}
          style={{ border: "none", background: "transparent", cursor: "pointer", color: "#e74c3c", fontSize: "18px" }}
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
}
