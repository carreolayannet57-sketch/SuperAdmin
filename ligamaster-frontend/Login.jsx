import React, { useState } from "react";

export default function Login({ setToken }) {
  const [input, setInput] = useState("");

  const handleLogin = () => {
    if (input.trim() === "") return alert("Pega tu token");
    setToken(input);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-4 rounded-2xl shadow">
      <h2 className="text-xl font-bold mb-4 text-center">Login</h2>
      <input
        type="text"
        placeholder="Pega tu token"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />
      <button
        onClick={handleLogin}
        className="w-full bg-green-500 text-white py-2 rounded-xl hover:bg-green-600"
      >
        Entrar
      </button>
    </div>
  );
}