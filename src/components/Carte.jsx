import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import L from "leaflet";

export default function Carte({ depart, arrivee }) {
  const [coords, setCoords] = useState({ depart: null, arrivee: null });

  // Convertir noms de villes en coordonnées (ex: via OpenStreetMap Nominatim)
  const getCoords = async (place) => {
    if (!place) return null;
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${place}`);
    const data = await res.json();
    if (data && data.length > 0) {
      return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
    }
    return null;
  };

  useEffect(() => {
    const fetchCoords = async () => {
      const dep = await getCoords(depart);
      const arr = await getCoords(arrivee);
      setCoords({ depart: dep, arrivee: arr });
    };
    fetchCoords();
  }, [depart, arrivee]);

  // Centre de la carte
  const center = coords.depart || [9.5, -13.7]; // Guinée par défaut

  return (
    <MapContainer center={center} zoom={6} style={{ height: "100%", width: "100%" }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      {coords.depart && <Marker position={coords.depart} icon={L.icon({ iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png', iconSize: [25,41], iconAnchor: [12,41] })} />}
      {coords.arrivee && <Marker position={coords.arrivee} icon={L.icon({ iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png', iconSize: [25,41], iconAnchor: [12,41] })} />}
      {coords.depart && coords.arrivee && <Polyline positions={[coords.depart, coords.arrivee]} color="blue" />}
    </MapContainer>
  );
}
