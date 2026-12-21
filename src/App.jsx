import { useState } from "react";
import ListaTareas from "./ListaTareas.jsx";
import "./App.css";


const tareasIniciales = [
  { id: 1, texto: "Crear el repo en github", hecha: true },
  { id: 2, texto: "COMPRAR SIDRA", hecha: true },
  { id: 3, texto: "Usar el gift card de biggie", hecha: false },
  { id: 4, texto: "Presentarme", hecha: false },
  { id: 5, texto: "Prueba (no sabia que poner)", hecha: false },
  { id: 6, texto: "Prueba 2 (no sabia que poner)", hecha: false },
];

const App = () => {
  const [tareas, setTareas] = useState(tareasIniciales);

  const toggleTarea = (id) => {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t))
    );
  };

 return (
  <main>
    <h1>Lista de Tareas - Roshka</h1>
    <ListaTareas tareas={tareas} onToggle={toggleTarea} />
  </main>
);
};

export default App;