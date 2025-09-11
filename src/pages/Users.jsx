import React, { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import api from "../api";
import SidebarAdmin from "../components/AdminSidebar";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 4; // un peu plus de users visibles

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users/getUsers"); 
        setUsers(res.data);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les utilisateurs.");
      }
    };
    fetchUsers();
  }, []);

  const roleStyle = (role) => {
    const base = { padding: "2px 8px", borderRadius: "10px", fontWeight: "600", fontSize: "12px", display: "inline-block" };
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
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", backgroundColor: "#f4f5f7" }}>
      <SidebarAdmin />

      <div style={{ marginLeft: "260px", padding: "25px", flex: 1 }}>
        <h1 style={{ textAlign: "center", marginBottom: "35px", color: "#2c3e50", fontSize: "26px" }}>
          Liste des Utilisateurs
        </h1>

        {error && <div style={{ color: "red", textAlign: "center", marginBottom: "20px" }}>{error}</div>}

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
                    style={{
                      background: "#3498db",
                      border: "none",
                      color: "#fff",
                      padding: "4px 8px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#2980b9")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#3498db")}
                    onClick={() => alert(`Modifier l'utilisateur: ${u.nom || u.email}`)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    style={{
                      background: "#e74c3c",
                      border: "none",
                      color: "#fff",
                      padding: "4px 8px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#c0392b")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#e74c3c")}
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
      </div>
    </div>
  );
}
