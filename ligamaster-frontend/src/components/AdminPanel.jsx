import React, { useState, useEffect } from "react";
import CrearEquipo from "./CrearEquipo";

export default function AdminPanel({ token }) {
  const [equipos, setEquipos] = useState([]);
  const [loading, setLoading] = useState(false);

  // Cargar equipos al montar el componente
  useEffect(() => {
    cargarEquipos();
  }, []);

  const cargarEquipos = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/equipos", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setEquipos(data);
    } catch (err) {
      console.error("Error al cargar equipos:", err);
    }
    setLoading(false);
  };

  const handleEquipoCreado = () => {
    cargarEquipos(); // Recargar lista después de crear un equipo
  };

  const handleEliminar = async (equipoId) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este equipo?")) {
      try {
        const res = await fetch(`http://localhost:3000/equipos/${equipoId}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          alert("Equipo eliminado");
          cargarEquipos();
        } else {
          alert("Error al eliminar equipo");
        }
      } catch (err) {
        alert("Error: " + err.message);
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-6 p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Panel de Administración ⚙️</h2>
      
      {/* Sección crear equipo */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Crear Nuevo Equipo</h3>
        <CrearEquipo token={token} onEquipoCreado={handleEquipoCreado} />
      </div>

      {/* Sección lista de equipos */}
      <div className="mt-8 pt-8 border-t-2">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Equipos Registrados ({equipos.length})
        </h3>

        {loading ? (
          <p className="text-gray-500">Cargando equipos...</p>
        ) : equipos.length === 0 ? (
          <p className="text-gray-500 text-center py-6">No hay equipos registrados aún</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {equipos.map((equipo) => (
              <div
                key={equipo.id}
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg flex justify-between items-center shadow-md hover:shadow-lg transition"
              >
                <div>
                  <p className="font-bold text-lg">{equipo.nombre}</p>
                  <p className="text-sm text-blue-100">ID: {equipo.id}</p>
                </div>
                <button
                  onClick={() => handleEliminar(equipo.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                >
                  🗑️ Eliminar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}