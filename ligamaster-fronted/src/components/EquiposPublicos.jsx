import React, { useState, useEffect } from "react";

export default function EquiposPublicos() {
  const [activeTab, setActiveTab] = useState("general");
  const [equipos, setEquipos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    cargarEquipos();
  }, []);

  const cargarEquipos = async () => {
    try {
      setCargando(true);
      setError("");
      const response = await fetch("http://localhost:3000/equipos/publicos/todos");
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      const data = await response.json();
      setEquipos(data);
    } catch (err) {
      console.error("Error detallado:", err);
      setError("No se pudieron cargar los equipos. Intenta más tarde. (Ver consola del navegador)");
    } finally {
      setCargando(false);
    }
  };

  const partidos = [
    { id: 1, local: "Real Madrid", visitante: "Barcelona", golesLocal: 2, golesVisitante: 1, hora: "3:00 p.m.", fecha: "Mañana" },
    { id: 2, local: "Atletico Madrid", visitante: "Valencia", golesLocal: 1, golesVisitante: 0, hora: "5:00 p.m.", fecha: "Mañana" },
    { id: 3, local: "Sevilla", visitante: "Real Sociedad", golesLocal: 0, golesVisitante: 0, hora: "8:00 p.m.", fecha: "Mañana" },
  ];

  const posiciones = [
    { posicion: 1, equipo: "Real Madrid", pj: 17, pg: 12, pe: 3, pp: 2, gf: 35, gc: 15, dg: 20, pts: 39 },
    { posicion: 2, equipo: "Barcelona", pj: 17, pg: 11, pe: 2, pp: 4, gf: 38, gc: 18, dg: 20, pts: 35 },
    { posicion: 3, equipo: "Atletico Madrid", pj: 17, pg: 10, pe: 3, pp: 4, gf: 32, gc: 16, dg: 16, pts: 33 },
    { posicion: 4, equipo: "Valencia", pj: 17, pg: 9, pe: 2, pp: 6, gf: 28, gc: 20, dg: 8, pts: 29 },
    { posicion: 5, equipo: "Sevilla", pj: 17, pg: 8, pe: 3, pp: 6, gf: 25, gc: 22, dg: 3, pts: 27 },
  ];

  const jugadores = [
    { id: 1, nombre: "Cristiano Ronaldo", equipo: "Real Madrid", posicion: "Delantero", goles: 15 },
    { id: 2, nombre: "Lionel Messi", equipo: "Barcelona", posicion: "Delantero", goles: 18 },
    { id: 3, nombre: "Luis Suárez", equipo: "Atletico Madrid", posicion: "Delantero", goles: 12 },
    { id: 4, nombre: "Karim Benzema", equipo: "Real Madrid", posicion: "Delantero", goles: 14 },
    { id: 5, nombre: "Robert Lewandowski", equipo: "Barcelona", posicion: "Delantero", goles: 16 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 p-6 shadow-xl">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">LigaMaster</h1>
          <p className="text-gray-300">Sigue todo sobre los equipos, partidos y posiciones</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          {[
            { id: "general", label: "Información General", icon: "ℹ️" },
            { id: "partidos", label: "Partidos", icon: "🎯" },
            { id: "posiciones", label: "Posiciones", icon: "🏆" },
            { id: "jugadores", label: "Jugadores", icon: "👥" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* INFORMACIÓN GENERAL */}
        {activeTab === "general" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-blue-500 transition">
              <h2 className="text-2xl font-bold mb-4 text-blue-400">⚽ Equipos</h2>
              {cargando ? (
                <div className="text-center py-8">
                  <p className="text-gray-400">Cargando equipos...</p>
                </div>
              ) : error ? (
                <div className="bg-red-900/30 border border-red-500 rounded-lg p-4">
                  <p className="text-red-300">{error}</p>
                </div>
              ) : equipos.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-400">No hay equipos registrados aún</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {equipos.map((equipo) => {
                    const emojis = ["⚪", "🔵", "🔴", "🟠", "🟢", "🟣", "🟡", "⚫"];
                    const logoIndex = equipo.id % emojis.length;
                    return (
                      <div
                        key={equipo.id}
                        className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{emojis[logoIndex]}</span>
                          <div>
                            <p className="font-semibold">{equipo.nombre}</p>
                            <p className="text-gray-400 text-sm">
                              📅 {new Date(equipo.creado_en).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <span className="text-blue-400 font-bold">📊</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-purple-500 transition">
              <h2 className="text-2xl font-bold mb-4 text-purple-400">📊 Estadísticas</h2>
              <div className="space-y-4">
                <div className="p-4 bg-gray-700/50 rounded-lg">
                  <p className="text-gray-400 text-sm">Total de Equipos</p>
                  <p className="text-3xl font-bold text-blue-400">{equipos.length}</p>
                </div>
                <div className="p-4 bg-gray-700/50 rounded-lg">
                  <p className="text-gray-400 text-sm">Partidos Esta Semana</p>
                  <p className="text-3xl font-bold text-purple-400">{partidos.length}</p>
                </div>
                <div className="p-4 bg-gray-700/50 rounded-lg">
                  <p className="text-gray-400 text-sm">Jugadores Registrados</p>
                  <p className="text-3xl font-bold text-green-400">{jugadores.length}+</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PARTIDOS */}
        {activeTab === "partidos" && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-6">🎯 Próximos Partidos</h2>
            {partidos.map((partido) => (
              <div
                key={partido.id}
                className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-blue-500 transition hover:shadow-xl hover:shadow-blue-500/20"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm mb-2">{partido.fecha} • {partido.hora}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex-1 text-right">
                        <p className="text-xl font-bold">{partido.local}</p>
                        <p className="text-3xl font-bold text-blue-400">{partido.golesLocal}</p>
                      </div>
                      <div className="px-6 text-center">
                        <p className="text-gray-500 text-sm">VS</p>
                      </div>
                      <div className="flex-1">
                        <p className="text-xl font-bold">{partido.visitante}</p>
                        <p className="text-3xl font-bold text-purple-400">{partido.golesVisitante}</p>
                      </div>
                    </div>
                  </div>
                  <button className="ml-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold hover:shadow-lg transition">
                    Ver Detalles
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* POSICIONES */}
        {activeTab === "posiciones" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">🏆 Tabla de Posiciones</h2>
            <div className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-blue-900 to-purple-900">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold">#</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">Equipo</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold">PJ</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold">PG</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold">PE</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold">PP</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold">GF</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold">GC</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold">DG</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-yellow-400">Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {posiciones.map((pos, idx) => (
                      <tr
                        key={pos.posicion}
                        className="border-t border-gray-700 hover:bg-gray-700/50 transition"
                      >
                        <td className="px-4 py-3 font-bold text-blue-400">{pos.posicion}</td>
                        <td className="px-4 py-3 font-semibold">{pos.equipo}</td>
                        <td className="px-4 py-3 text-center">{pos.pj}</td>
                        <td className="px-4 py-3 text-center text-green-400">{pos.pg}</td>
                        <td className="px-4 py-3 text-center text-yellow-400">{pos.pe}</td>
                        <td className="px-4 py-3 text-center text-red-400">{pos.pp}</td>
                        <td className="px-4 py-3 text-center">{pos.gf}</td>
                        <td className="px-4 py-3 text-center">{pos.gc}</td>
                        <td className="px-4 py-3 text-center font-semibold">{pos.dg}</td>
                        <td className="px-4 py-3 text-center font-bold text-yellow-400">{pos.pts}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* JUGADORES */}
        {activeTab === "jugadores" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">👥 Mejores Jugadores</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jugadores.map((jugador) => (
                <div
                  key={jugador.id}
                  className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-yellow-500 transition hover:shadow-xl hover:shadow-yellow-500/20"
                >
                  <div className="text-center">
                    <p className="text-4xl mb-3">⚽</p>
                    <h3 className="text-xl font-bold mb-2">{jugador.nombre}</h3>
                    <p className="text-gray-400 mb-1">{jugador.equipo}</p>
                    <p className="text-sm text-blue-400 font-semibold mb-4">{jugador.posicion}</p>
                    <div className="bg-gray-700/50 rounded-lg p-3">
                      <p className="text-gray-400 text-sm">Goles Anotados</p>
                      <p className="text-3xl font-bold text-yellow-400">{jugador.goles}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}