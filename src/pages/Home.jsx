import { Link, useNavigate } from "react-router-dom";
import taxiBg from "../assets/fond_image.jpg"; // image de fond
import logo from "../assets/logoprojet.jpg";    // logo
import Navbar from "../components/Navbar";

export default function Home() {
  const navigate = useNavigate();

  const handleReservation = () => {
    navigate("/profil");
  };

  const buttonStyle = {
    marginTop: "2rem",
    padding: "1rem 2rem",
    fontSize: "1.2rem",
    fontWeight: "bold",
    backgroundColor: "#FFD700", // jaune taxi
    color: "black",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  };

  const styleImage = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundImage: `url(${taxiBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    zIndex: -1
  };

  // Conteneur pour aligner les 2 divs côte à côte
  const containerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    height: "100vh",
    padding: "0 10%"
  };

  const style = {
    width: "40%",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    textAlign: "center"
  };

  const textStyle = {
    width: "40%",
    color: "white",
    fontSize: "2rem",
    fontWeight: "bold",
    textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)"
  };

  return (
    <>
      <Navbar />
      <div style={styleImage}></div>

      {/* Conteneur qui aligne les deux divs */}
      <div style={containerStyle}>
        <div style={style}>
          <h1 className="text-4xl mb-4 font-bold">Bienvenue sur Taxi-Guinée</h1>
          <p className="text-lg mb-8 font-bold">
            Réservez facilement un chauffeur fiable et sécurisé, partout en Guinée.
          </p>
          <button style={buttonStyle} onClick={handleReservation}>
            Réservez maintenant
          </button>
        </div>

        <div style={textStyle}>
          <h2>
            Le trajet facile, <br />
            le sourire garanti
          </h2>
        </div>
      </div>
    </>
  );
}
