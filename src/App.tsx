import { Routes, Route, Form } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import ResultatsTrajets from "./pages/ResultatsTrajets";
import About from "./pages/About";
import Trajet from "./pages/Trajets"
import Log from './components/log/Log'
import DashboardChauffeur from './pages/DashboardChauffeur'
import AdminDashboard from './pages/AdminDashboard'
import React, { useEffect, useState } from "react";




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
      <Route path="/resultats-trajets" element={<ResultatsTrajets />} />
      <Route path="/about" element={<About />} />
      <Route path="/trajets" element={<Trajet />} />
      <Route path="/profil" element={<Log />} />
      <Route path="/dashboard-chauffeur" element={<DashboardChauffeur />} />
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
