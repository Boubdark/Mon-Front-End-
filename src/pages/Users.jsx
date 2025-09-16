import React, { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaSpinner } from "react-icons/fa";
import api from "../api";
import SidebarAdmin from "../components/AdminSidebar";
import AdminTopbar from "../components/AdminTopbar";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [globalMessage, setGlobalMessage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const usersPerPage = 4;

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const clearMessage = () => setGlobalMessage(null);

  useEffect(() => {
    if (globalMessage) {
      const timer = setTimeout(() => clearMessage(), 4000);
      return () => clearTimeout(timer);
    }
  }, [globalMessage]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/users/getUsers");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      setGlobalMessage({ text: "Impossible de charger les utilisateurs.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const roleStyle = (role) => {
    const base = {
      padding: "2px 8px",
      borderRadius: "10px",
      fontWeight: "600",
      fontSize: "12px",
      display: "inline-block",
    };
    switch (role) {
      case "admin":
        return { ...base, backgroundColor: "#e67e22", color: "#fff" };
      case "driver":
        return { ...base, backgroundColor: "#2980b9", color: "#fff" };
      default:
        return { ...base, backgroundColor: "#27ae60", color: "#fff" };
    }
  };

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      {/* Sidebar */}
      <SidebarAdmin isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Contenu principal */}
      <div
        style={{
          flex: 1,
          marginLeft: isSidebarOpen ? "240px" : "60px",
          transition: "margin-left 0.3s",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#f4f5f7",
        }}
      >
        {/* Messages globaux */}
        {globalMessage && (
          <div style={messageStyle(globalMessage.type)}>
            {globalMessage.text}
          </div>
        )}

        {/* Topbar sticky */}
        <div style={{ position: "sticky", top: 0, zIndex: 1000 }}>
          <AdminTopbar title="Liste des Utilisateurs" toggleSidebar={toggleSidebar} />
        </div>

        {/* Contenu scrollable */}
        <div style={{ padding: "25px", flex: 1, overflowY: "auto" }}>
          {loading ? (
            <div style={spinnerWrapper}>
              <FaSpinner className="spin" style={{ fontSize: "40px", marginBottom: "12px" }} />
              <p>Chargement des utilisateurs...</p>
              <style>{`
                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
              `}</style>
            </div>
          ) : (
            <>
              {users.length === 0 ? (
                <p style={{ textAlign: "center", color: "#777", fontSize: "14px" }}>Aucun utilisateur trouvé.</p>
              ) : (
                <div style={{ display: "grid", gap: "12px" }}>
                  {currentUsers.map((u) => (
                    <div
                      key={u._id}
                      style={{
                        backgroundColor: "#fff",
                        borderRadius: "8px",
                        padding: "15px 20px",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontSize: "14px",
                      }}
                    >
                      <div style={{ lineHeight: "1.4" }}>
                        <div style={{ fontWeight: "600", color: "#2c3e50" }}>{u.nom || "Inconnu"}</div>
                        <div style={{ color: "#555" }}>{u.email}</div>
                        <span style={{ ...roleStyle(u.role), marginTop: "4px", display: "inline-block" }}>{u.role}</span>
                      </div>

                      <div style={{ display: "flex", gap: "10px" }}>
                        <button
                          style={buttonStyle("#3498db")}
                          onClick={() => alert(`Modifier l'utilisateur: ${u.nom || u.email}`)}
                        >
                          <FaEdit />
                        </button>
                        <button
                          style={buttonStyle("#e74c3c")}
                          onClick={() => alert(`Supprimer l'utilisateur: ${u.nom || u.email}`)}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div style={{ marginTop: "20px", textAlign: "center" }}>
                      {Array.from({ length: totalPages }, (_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => setCurrentPage(i + 1)}
                          style={{
                            margin: "0 4px",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            border: "none",
                            cursor: "pointer",
                            backgroundColor: currentPage === i + 1 ? "#FFD700" : "#bdc3c7",
                            color: currentPage === i + 1 ? "#2c3e50" : "#fff",
                            fontWeight: "600",
                            fontSize: "13px",
                            transition: "all 0.2s",
                          }}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Styles réutilisés du dashboard
const messageStyle = (type) => ({
  position: "fixed",
  top: "80px",
  left: "50%",
  transform: "translateX(-50%)",
  width: "90%",
  maxWidth: "600px",
  padding: "15px",
  textAlign: "center",
  fontWeight: "bold",
  zIndex: 2000,
  backgroundColor: type === "error" ? "#e74c3c" : "#2ecc71",
  color: "#fff",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
});

const spinnerWrapper = { display: "flex", justifyContent: "center", alignItems: "center", height: "60vh", flexDirection: "column", color: "#555" };

const buttonStyle = (bg) => ({
  background: bg,
  border: "none",
  color: "#fff",
  padding: "4px 8px",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "14px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.2s",
});
