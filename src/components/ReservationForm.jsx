import React, { useState, useEffect } from "react";

export default function ReservationForm({ onQuote }) {
  const [formData, setFormData] = useState({
    depart: "",
    arrivee: "",
    date: new Date().toISOString().split("T")[0],
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    pax: 1,
    type: "eco",
  });

  // Envoie les données au Dashboard à chaque modification
  useEffect(() => {
    onQuote(formData);
  }, [formData, onQuote]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <form style={{ display: "flex", flexDirection: "column", gap: 12, backgroundColor: "white", padding: 20, borderRadius: 10, boxShadow: "0 2px 6px rgba(0,0,0,0.2)" }}>
      <input
        type="text"
        name="depart"
        placeholder="Lieu de départ"
        value={formData.depart}
        onChange={handleChange}
        style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", fontSize: 14 }}
      />
      <input
        type="text"
        name="arrivee"
        placeholder="Destination"
        value={formData.arrivee}
        onChange={handleChange}
        style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", fontSize: 14 }}
      />
      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", fontSize: 14 }}
      />
      <input
        type="time"
        name="time"
        value={formData.time}
        onChange={handleChange}
        style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", fontSize: 14 }}
      />
      <input
        type="number"
        name="pax"
        min="1"
        value={formData.pax}
        onChange={handleChange}
        style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", fontSize: 14 }}
      />
      <select
        name="type"
        value={formData.type}
        onChange={handleChange}
        style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", fontSize: 14 }}
      >
        <option value="eco">Économique</option>
        <option value="confort">Confort</option>
        <option value="lux">Luxe</option>
      </select>
    </form>
  );
}
