import React, { useState } from "react";

export default function CrearEquipo({ token }) {
  const [nombre, setNombre] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCrear = async () => {
    if (!nombre.trim()) {
      alert("Por favor ingresa un nombre para el equipo");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/equipos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ nombre }),
      });
      const data = await res.json();
      
      if (res.ok) {
        alert("✅ " + data.message);
        setNombre("");
      } else {
        alert("❌ " + (data.error || "Error al crear equipo"));
      }
    } catch (err) {
      alert("❌ Error: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow mb-4">
      <input
        type="text"
        placeholder="Nombre del equipo"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="w-full p-2 border rounded mb-2"
        disabled={loading}
      />
      <button
        onClick={handleCrear}
        disabled={loading}
        className="w-full bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 disabled:opacity-50"
      >
        {loading ? "Creando..." : "Crear equipo"}
      </button>
    </div>
  );
}