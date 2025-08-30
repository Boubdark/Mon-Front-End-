import React, { createContext, useState, useContext } from "react";

const TarifsContext = createContext();

export const TarifsProvider = ({ children }) => {
  const [tarifs, setTarifs] = useState([
    { depart: "Matoto", arrivee: "Kaloum", prix: 150000 },
    { depart: "Ratoma", arrivee: "Dixinn", prix: 80000 },
  ]);

  return (
    <TarifsContext.Provider value={{ tarifs, setTarifs }}>
      {children}
    </TarifsContext.Provider>
  );
};

export const useTarifs = () => useContext(TarifsContext);
