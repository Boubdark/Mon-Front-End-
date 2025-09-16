import React, { useEffect, useState } from "react";
import api from "../api";
import SidebarClient from "../components/SidebarClient";
import Topbar from "../components/ClientTopbar";
import ComplaintModal from "../components/ComplaintModal";

export default function MessagesClient() {
  const [messages, setMessages] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false); // 🔹 État pour gérer le sidebar

  // Récupérer l'email et le nom du client depuis la session
  const clientEmail = sessionStorage.getItem("userEmail");
  const clientName = sessionStorage.getItem("userName") || "Anonyme";

  // Fonction pour récupérer les messages
  const fetchMessages = async () => {
    if (!clientEmail) return setError("Email client introuvable");
    try {
      const res = await api.get(`/complains/my?email=${clientEmail}`);
      setMessages(res.data);
      setError("");
    } catch (err) {
      setError("Impossible de charger vos messages");
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Fonction pour envoyer un nouveau message
  const handleSendMessage = async (formData) => {
    try {
      const payload = { ...formData, clientEmail, clientName };
      const res = await api.post("/complains", payload);
      setMessages((prev) => [...prev, res.data]);
      setShowModal(false);
      setSelectedMessage(null);
      setSuccess("Message envoyé avec succès !");
      setError("");
    } catch (err) {
      setError("Erreur lors de l'envoi du message");
      setSuccess("");
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      {/* Sidebar */}
      <SidebarClient isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Contenu principal */}
      <div
        style={{
          flex: 1,
          marginLeft: sidebarOpen ? "260px" : "70px", // 🔹 Ajustement selon ouverture/fermeture
          backgroundColor: "#f5f6fa",
          transition: "margin-left 0.3s ease",
        }}
      >
        {/* Topbar */}
        <Topbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Contenu principal avec un peu d'espace */}
        <div style={{ padding: "20px" }}>
          <h1 style={{ textAlign: "center", marginBottom: "20px" }}>📩 Mes messages / plaintes</h1>

          {error && <div style={{ color: "red", textAlign: "center", marginBottom: "10px" }}>{error}</div>}
          {success && <div style={{ color: "green", textAlign: "center", marginBottom: "10px" }}>{success}</div>}

          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <button
              onClick={() => {
                setSelectedMessage(null);
                setShowModal(true);
              }}
              style={{
                padding: "10px 20px",
                backgroundColor: "#2ecc71",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              ➕ Envoyer un nouveau message
            </button>
          </div>

          {messages.length === 0 ? (
            <p style={{ textAlign: "center", color: "#777" }}>Vous n'avez envoyé aucun message.</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              {messages.map((m) => (
                <div
                  key={m._id}
                  style={{
                    backgroundColor: "#fff",
                    padding: "15px",
                    borderRadius: "10px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                  }}
                >
                  <p><strong> Type :</strong> {m.type}</p>
                  <p><strong> Description :</strong> {m.description}</p>
                  <p><strong> Statut :</strong> {m.status}</p>
                </div>
              ))}
            </div>
          )}

          {showModal && (
            <ComplaintModal
              onClose={() => setShowModal(false)}
              onSend={handleSendMessage}
              initialData={selectedMessage}
            />
          )}
        </div>
      </div>
    </div>
  );
}
