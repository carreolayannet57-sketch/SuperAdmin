import React, { useState } from "react";

export default function Login({ setToken }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = async () => {
    // Llamada al backend para autenticar
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: user, password: pass }),
    });
    const data = await res.json();

    if (data.token) setToken(data.token);
    else alert("Usuario o contraseña incorrectos");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-4 rounded-2xl shadow mt-6">
      <input
        type="text"
        placeholder="Usuario"
        value={user}
        onChange={(e) => setUser(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />
      <button
        onClick={handleLogin}
        className="w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600"
      >
        Iniciar sesión
      </button>
    </div>
  );
}