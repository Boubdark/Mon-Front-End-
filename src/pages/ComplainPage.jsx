import React, { useState, useEffect } from "react";
import AdminSidebar from "../components/AdminSidebar";
import AdminTopbar from "../components/AdminTopbar";
import ComplainDashboard from "../components/ComplainDashboard";
import { FaSpinner } from "react-icons/fa";

export default function ComplainPage() {
  const [isOpen, setIsOpen] = useState(true);
  const [loading, setLoading] = useState(true);

  const toggleSidebar = () => setIsOpen(!isOpen);

  // Simulation du chargement des données
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f6fa" }}>
      {/* Sidebar */}
      <AdminSidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />

      {/* Wrapper du contenu */}
      <div
        style={{
          flex: 1,
          marginLeft: isOpen ? "240px" : "60px",
          transition: "margin-left 0.3s",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Topbar sticky */}
        <div style={{ position: "sticky", top: 0, zIndex: 1000 }}>
          <AdminTopbar title="Plaintes des clients" toggleSidebar={toggleSidebar} />
        </div>

        {/* Contenu scrollable */}
        <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
          {loading ? (
            <div style={{ textAlign: "center", marginTop: "50px", color: "#555" }}>
              <FaSpinner className="spin" style={{ fontSize: "40px", marginBottom: "12px" }} />
              <p>Chargement des plaintes...</p>
              <style>{`
                .spin {
                  animation: spin 1s linear infinite;
                }
                @keyframes spin {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
              `}</style>
            </div>
          ) : (
            <ComplainDashboard />
          )}
        </div>
      </div>
    </div>
  );
}
