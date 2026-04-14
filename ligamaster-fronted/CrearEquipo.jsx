import React, { useState } from "react";

export default function CrearEquipo({ token, onNuevoEquipo }) {
  const [nombre, setNombre] = useState("");

  const handleCrear = async () => {
    if (!nombre.trim()) return alert("Ingresa un nombre");

    const res = await fetch("http://localhost:3000/equipos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ nombre }),
    });

    if (res.ok) {
      const data = await res.json();
      onNuevoEquipo(data); // Actualiza lista en App.jsx
      setNombre("");
    } else {
      alert("Error al crear equipo");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-4 rounded-2xl shadow mb-6">
      <input
        type="text"
        placeholder="Nombre del equipo"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />
      <button
        onClick={handleCrear}
        className="w-full bg-purple-500 text-white py-2 rounded-xl hover:bg-purple-600"
      >
        Crear equipo
      </button>
    </div>
  );
}