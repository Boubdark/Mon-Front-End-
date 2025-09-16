import { Routes, Route, Form } from "react-router-dom";
import React, { useEffect, useState } from "react";

//============== IMPORTER LES DIFFERENTES PAGES ============================// 
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Trajet from "./pages/Trajets"
import Log from './components/log/Log'
import DashboardChauffeur from './pages/DashboardChauffeur'
import AdminDashboard from './pages/AdminDashboard'
import Reservation from './pages/Reservation'
import Driver from './pages/Driver'
import User from './pages/Users'
import MesReservations from './pages/Mes_Reservations'
import TrajetDriver from './pages/TrajetDriver'
import TableauBord from './pages/TableauBord'
import ComplainPage from './pages/ComplainPage'
import ComplainClient from './pages/ComplainClient'

function App() {

  // état des trajets
  const [trajets, setTrajets] = useState([]);

  // au chargement, récupérer depuis localStorage
  useEffect(() => {
    const saved = localStorage.getItem("trajets");
    if (saved) {
      setTrajets(JSON.parse(saved));
    }
  }, []);

  // quand trajets change, sauvegarder dans localStorage
  useEffect(() => {
    localStorage.setItem("trajets", JSON.stringify(trajets));
  }, [trajets]);
  return (
    
    <Routes>
       
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/trajets" element={<Trajet />} />
      <Route path="/profil" element={<Log />} />
      <Route path="/reservations" element={<Reservation />} />
      <Route path="/dashboard-chauffeur" element={<DashboardChauffeur />} />
      <Route path="/drivers" element={<Driver/>} />
      <Route path="/driver/trips" element={<TrajetDriver/>} />
      <Route path="/users" element={<User/>} />
      <Route path="/mes-reservations" element={<MesReservations/>} />
      <Route path="/admin-dashboard" element={<TableauBord/>} />
      <Route path="/admin/complains" element={<ComplainPage/>} />
      <Route path="/complain" element={<ComplainClient/>} />
      <Route
            path="/admin"
            element={<AdminDashboard trajets={trajets} setTrajets={setTrajets} />}
          />
          <Route
            path="/client"
            element={<Dashboard trajets={trajets} setTrajets={setTrajets} />}
          />
    </Routes>
  );
}

export default App;
