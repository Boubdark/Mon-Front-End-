import React, { useState, useEffect } from "react";

export default function TrajetModal({ chauffeurs, onClose, onCreate, initialData }) {
  const [form, setForm] = useState({
    driver: "",
    origin: "",
    destination: "",
    date: "",
    price: "",
    seatsTotal: "",
  });
  const [error, setError] = useState("");

  // 🔹 Pré-remplir le formulaire si initialData existe (édition)
  useEffect(() => {
    if (initialData) {
      setForm({
        driver: initialData.driver?._id || "",
        origin: initialData.origin || "",
        destination: initialData.destination || "",
        date: initialData.date ? new Date(initialData.date).toISOString().slice(0, 10) : "",
        price: initialData.price || "",
        seatsTotal: initialData.seatsTotal || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { driver, origin, destination, date, price, seatsTotal } = form;
    if (!driver || !origin || !destination || !date || !price || !seatsTotal) {
      setError("Veuillez remplir tous les champs !");
      return;
    }

    try {
      await onCreate({
        driver,
        origin,
        destination,
        date,
        price,
        seatsTotal: parseInt(seatsTotal),
      });
    } catch (err) {
      setError(err.message || "Erreur serveur");
    }
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2 style={{ marginBottom: "20px", textAlign: "center" }}>
          {initialData ? "Modifier le trajet" : "Créer un trajet"}
        </h2>
        {error && <div style={{ color: "red", marginBottom: "10px", textAlign: "center" }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
          <input type="text" name="origin" placeholder="Ville départ" value={form.origin} onChange={handleChange} style={inputStyle} />
          <input type="text" name="destination" placeholder="Ville arrivée" value={form.destination} onChange={handleChange} style={inputStyle} />
          <input type="date" name="date" value={form.date} onChange={handleChange} style={inputStyle} />
          <select name="driver" value={form.driver} onChange={handleChange} style={inputStyle}>
            <option value="">--Choisir un chauffeur--</option>
            {chauffeurs.map((c) => (
              <option key={c._id} value={c._id}>{c.nom}</option>
            ))}
          </select>
          <input type="number" name="price" placeholder="Prix" value={form.price} onChange={handleChange} style={inputStyle} />
          <input type="number" name="seatsTotal" placeholder="Nombre de places" value={form.seatsTotal} onChange={handleChange} style={inputStyle} />

          <button type="submit" style={submitStyle}>
            {initialData ? "Modifier" : "Créer"}
          </button>
          <button type="button" onClick={onClose} style={cancelStyle}>Annuler</button>
        </form>
      </div>
    </div>
  );
}

// Styles
const overlayStyle = {
  position: "fixed",
  top: 0, left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalStyle = {
  backgroundColor: "#fff",
  padding: "30px",
  borderRadius: "10px",
  width: "500px",
  maxWidth: "90%",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
};

const inputStyle = {
  padding: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const submitStyle = {
  gridColumn: "span 2",
  padding: "12px",
  borderRadius: "6px",
  backgroundColor: "#2ecc71",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold",
};

const cancelStyle = {
  gridColumn: "span 2",
  padding: "12px",
  borderRadius: "6px",
  backgroundColor: "#e74c3c",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold",
};
