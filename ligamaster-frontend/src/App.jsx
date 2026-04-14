import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import AuthPage from "./components/AuthPage";
import EquiposPublicos from "./components/EquiposPublicos";
import AdminPanel from "./components/AdminPanel";

function Navigation({ token, setToken }) {
  return (
    <nav className="bg-gradient-to-r from-blue-900 to-purple-900 text-white p-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          ⚽ LigaMaster
        </Link>
        <div className="flex gap-6">
          <Link to="/" className="hover:text-blue-300 transition">
            Inicio
          </Link>
          {token ? (
            <>
              <Link to="/admin" className="hover:text-blue-300 transition">
                Mi Panel
              </Link>
              <button
                onClick={() => {
                  setToken("");
                  localStorage.removeItem("token");
                }}
                className="hover:text-red-300 transition"
              >
                Cerrar Sesión
              </button>
            </>
          ) : (
            <Link to="/login" className="hover:text-blue-300 transition">
              Iniciar Sesión
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");

  return (
    <BrowserRouter>
      <Routes>
        {/* Página de autenticación (pantalla completa) */}
        <Route 
          path="/login" 
          element={token ? <Navigate to="/admin" /> : <AuthPage setToken={setToken} />} 
        />

        {/* Página pública - accesible para todos */}
        <Route 
          path="/" 
          element={
            <>
              <Navigation token={token} setToken={setToken} />
              <EquiposPublicos />
            </>
          } 
        />

        {/* Admin - Protegida */}
        <Route 
          path="/admin" 
          element={
            token ? (
              <>
                <Navigation token={token} setToken={setToken} />
                <div className="max-w-7xl mx-auto p-6">
                  <AdminPanel token={token} />
                </div>
              </>
            ) : (
              <Navigate to="/login" />
            )
          } 
        />

        {/* Ruta por defecto */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}