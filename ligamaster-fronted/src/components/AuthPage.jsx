import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Validador de contraseña
function validatePassword(password) {
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
  };

  const strength = Object.values(checks).filter(Boolean).length;
  
  return {
    checks,
    strength,
    level: strength <= 1 ? "Muy débil" : strength <= 2 ? "Débil" : strength <= 3 ? "Media" : strength <= 4 ? "Fuerte" : "Muy fuerte",
    color: strength <= 1 ? "bg-red-500" : strength <= 2 ? "bg-orange-500" : strength <= 3 ? "bg-yellow-500" : strength <= 4 ? "bg-blue-500" : "bg-green-500",
    textColor: strength <= 1 ? "text-red-400" : strength <= 2 ? "text-orange-400" : strength <= 3 ? "text-yellow-400" : strength <= 4 ? "text-blue-400" : "text-green-400",
  };
}

// Componente de indicador de contraseña
function PasswordStrengthIndicator({ password }) {
  if (!password) return null;

  const validation = validatePassword(password);

  return (
    <div className="mt-3 space-y-2">
      {/* Barra de fortaleza */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-gray-200">Fortaleza:</p>
          <p className={`text-xs font-bold ${validation.textColor}`}>{validation.level}</p>
        </div>
        <div className="w-full h-2 bg-gray-600/50 rounded-full overflow-hidden">
          <div
            className={`h-full ${validation.color} transition-all duration-300`}
            style={{ width: `${(validation.strength / 5) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Checklist de requisitos */}
      <div className="text-xs space-y-1 bg-white/5 rounded-lg p-3 border border-gray-500/30">
        <div className={`flex items-center gap-2 ${validation.checks.length ? "text-green-300" : "text-gray-400"}`}>
          <span>{validation.checks.length ? "✓" : "○"} Mínimo 8 caracteres</span>
        </div>
        <div className={`flex items-center gap-2 ${validation.checks.uppercase ? "text-green-300" : "text-gray-400"}`}>
          <span>{validation.checks.uppercase ? "✓" : "○"} Mayúscula (A-Z)</span>
        </div>
        <div className={`flex items-center gap-2 ${validation.checks.lowercase ? "text-green-300" : "text-gray-400"}`}>
          <span>{validation.checks.lowercase ? "✓" : "○"} Minúscula (a-z)</span>
        </div>
        <div className={`flex items-center gap-2 ${validation.checks.number ? "text-green-300" : "text-gray-400"}`}>
          <span>{validation.checks.number ? "✓" : "○"} Número (0-9)</span>
        </div>
        <div className={`flex items-center gap-2 ${validation.checks.special ? "text-green-300" : "text-gray-400"}`}>
          <span>{validation.checks.special ? "✓" : "○"} Carácter especial (!@#$%^&*)</span>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage({ setToken }) {
  const [tab, setTab] = useState("login");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // === LOGIN ===
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: loginUser, password: loginPass }),
      });
      const data = await res.json();
      if (data.token) {
        setToken(data.token);
        localStorage.setItem("token", data.token);
        navigate("/admin");
      } else {
        alert(data.message || "Usuario o contraseña incorrectos");
      }
    } catch (err) {
      alert("Error en el servidor: " + err.message);
    }
    setLoading(false);
  };

  // === REGISTRO ===
  const [regEmail, setRegEmail] = useState("");
  const [regUser, setRegUser] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regConfirm, setRegConfirm] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    
    const validation = validatePassword(regPass);
    if (validation.strength < 4) {
      alert("La contraseña no es lo suficientemente fuerte. Debe tener al menos 4 de los 5 requisitos.");
      return;
    }
    
    if (regPass !== regConfirm) {
      alert("Las contraseñas no coinciden");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: regEmail,
          username: regUser,
          password: regPass,
        }),
      });
      const data = await res.json();
      if (data.token) {
        alert("Registro exitoso. Iniciando sesión...");
        setToken(data.token);
        localStorage.setItem("token", data.token);
        navigate("/admin");
      } else {
        alert(data.message || "Error en el registro");
      }
    } catch (err) {
      alert("Error en el servidor: " + err.message);
    }
    setLoading(false);
  };

  // === RECUPERAR CONTRASEÑA ===
  const [recEmail, setRecEmail] = useState("");
  const [recCode, setRecCode] = useState("");
  const [recPass, setRecPass] = useState("");
  const [recStep, setRecStep] = useState(1);

  const handleRequestCode = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/auth/recover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: recEmail }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Código enviado a tu correo\nCódigo de prueba: " + data.code);
        setRecStep(2);
      } else {
        alert(data.message || "Correo no encontrado");
      }
    } catch (err) {
      alert("Error en el servidor: " + err.message);
    }
    setLoading(false);
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setRecStep(3);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    
    const validation = validatePassword(recPass);
    if (validation.strength < 4) {
      alert("La contraseña no es lo suficientemente fuerte. Debe tener al menos 4 de los 5 requisitos.");
      return;
    }
    
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: recEmail,
          code: recCode,
          newPassword: recPass,
        }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Contraseña actualizada. Inicia sesión");
        setTab("login");
        setRecEmail("");
        setRecCode("");
        setRecPass("");
        setRecStep(1);
      } else {
        alert(data.message || "Código inválido");
      }
    } catch (err) {
      alert("Error en el servidor: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4"
      style={{
        backgroundImage: 'url(/images/stadium.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>
      {/* Overlay oscuro con gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60"></div>
      
      {/* Luces parpadantes del estadio */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-12 left-10 w-8 h-8 bg-cyan-300 rounded-full blur-2xl opacity-0 animate-pulse-light"></div>
        <div className="absolute top-16 right-16 w-8 h-8 bg-cyan-300 rounded-full blur-2xl opacity-0 animate-pulse-light" style={{animationDelay: "0.5s"}}></div>
        <div className="absolute top-8 left-1/4 w-8 h-8 bg-cyan-300 rounded-full blur-2xl opacity-0 animate-pulse-light" style={{animationDelay: "1s"}}></div>
        <div className="absolute top-20 right-1/3 w-8 h-8 bg-cyan-300 rounded-full blur-2xl opacity-0 animate-pulse-light" style={{animationDelay: "1.5s"}}></div>
        <div className="absolute top-14 left-1/2 w-8 h-8 bg-cyan-300 rounded-full blur-2xl opacity-0 animate-pulse-light" style={{animationDelay: "2s"}}></div>
      </div>

      {/* Tarjeta Principal */}
      <div className="relative bg-black/30 backdrop-blur-2xl rounded-3xl shadow-2xl w-full max-w-md p-8 border border-cyan-400/40 hover:border-cyan-300/60 transition-colors z-10 max-h-[90vh] overflow-y-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">LigaMaster ⚽</h1>
          <p className="text-cyan-100 drop-shadow-md text-lg font-semibold">Gestor de Ligas Profesional</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setTab("login")}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
              tab === "login"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 shadow-lg shadow-cyan-400/50 border border-cyan-200"
                : "bg-white/10 text-cyan-100 hover:bg-white/20 border border-cyan-300/30"
            }`}
          >
            Iniciar Sesión
          </button>
          <button
            onClick={() => setTab("registro")}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
              tab === "registro"
                ? "bg-gradient-to-r from-green-400 to-cyan-500 text-gray-900 shadow-lg shadow-green-400/50 border border-green-200"
                : "bg-white/10 text-cyan-100 hover:bg-white/20 border border-green-300/30"
            }`}
          >
            Registrarse
          </button>
        </div>

        {/* FORMULARIO DE LOGIN */}
        {tab === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-cyan-100 mb-2 font-semibold text-sm">Usuario</label>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="Tu usuario"
                className="w-full px-4 py-3 bg-white/10 border border-cyan-300/60 rounded-xl text-white placeholder-cyan-200/50 focus:outline-none focus:border-cyan-300 focus:bg-white/20 focus:shadow-lg focus:shadow-cyan-400/30 transition"
              />
            </div>
            <div>
              <label className="block text-cyan-100 mb-2 font-semibold text-sm">Contraseña</label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Tu contraseña"
                className="w-full px-4 py-3 bg-white/10 border border-cyan-300/60 rounded-xl text-white placeholder-cyan-200/50 focus:outline-none focus:border-cyan-300 focus:bg-white/20 focus:shadow-lg focus:shadow-cyan-400/30 transition"
              />
            </div>
            <button
              type="button"
              onClick={() => setTab("recuperar")}
              className="text-sm text-cyan-200 hover:text-cyan-100 transition font-semibold"
            >
              ¿Olvidaste tu contraseña?
            </button>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-400/60 transition disabled:opacity-50 border border-cyan-300"
            >
              {loading ? "Cargando..." : "Iniciar Sesión"}
            </button>
          </form>
        )}

        {/* FORMULARIO DE REGISTRO */}
        {tab === "registro" && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-green-100 mb-2 font-semibold text-sm">Email</label>
              <input
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="tu@email.com"
                className="w-full px-4 py-3 bg-white/10 border border-green-300/60 rounded-xl text-white placeholder-green-200/50 focus:outline-none focus:border-green-300 focus:bg-white/20 focus:shadow-lg focus:shadow-green-400/30 transition"
              />
            </div>
            <div>
              <label className="block text-green-100 mb-2 font-semibold text-sm">Usuario</label>
              <input
                type="text"
                value={regUser}
                onChange={(e) => setRegUser(e.target.value)}
                placeholder="Tu usuario"
                className="w-full px-4 py-3 bg-white/10 border border-green-300/60 rounded-xl text-white placeholder-green-200/50 focus:outline-none focus:border-green-300 focus:bg-white/20 focus:shadow-lg focus:shadow-green-400/30 transition"
              />
            </div>
            <div>
              <label className="block text-green-100 mb-2 font-semibold text-sm">Contraseña</label>
              <input
                type="password"
                value={regPass}
                onChange={(e) => setRegPass(e.target.value)}
                placeholder="Contraseña segura"
                className="w-full px-4 py-3 bg-white/10 border border-green-300/60 rounded-xl text-white placeholder-green-200/50 focus:outline-none focus:border-green-300 focus:bg-white/20 focus:shadow-lg focus:shadow-green-400/30 transition"
              />
              <PasswordStrengthIndicator password={regPass} />
            </div>
            <div>
              <label className="block text-green-100 mb-2 font-semibold text-sm">Confirmar Contraseña</label>
              <input
                type="password"
                value={regConfirm}
                onChange={(e) => setRegConfirm(e.target.value)}
                placeholder="Confirma tu contraseña"
                className="w-full px-4 py-3 bg-white/10 border border-green-300/60 rounded-xl text-white placeholder-green-200/50 focus:outline-none focus:border-green-300 focus:bg-white/20 focus:shadow-lg focus:shadow-green-400/30 transition"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-green-400 to-cyan-500 text-gray-900 font-bold rounded-xl hover:shadow-lg hover:shadow-green-400/60 transition disabled:opacity-50 border border-green-300"
            >
              {loading ? "Registrando..." : "Crear Cuenta"}
            </button>
          </form>
        )}

        {/* RECUPERAR CONTRASEÑA - PASO 1 */}
        {tab === "recuperar" && recStep === 1 && (
          <form onSubmit={handleRequestCode} className="space-y-4">
            <button
              type="button"
              onClick={() => setTab("login")}
              className="text-sm text-cyan-200 hover:text-cyan-100 transition mb-4 font-semibold"
            >
              ← Volver al login
            </button>
            <div>
              <label className="block text-cyan-100 mb-2 font-semibold text-sm">Email Registrado</label>
              <input
                type="email"
                value={recEmail}
                onChange={(e) => setRecEmail(e.target.value)}
                placeholder="tu@email.com"
                className="w-full px-4 py-3 bg-white/10 border border-cyan-300/60 rounded-xl text-white placeholder-cyan-200/50 focus:outline-none focus:border-cyan-300 focus:bg-white/20 focus:shadow-lg focus:shadow-cyan-400/30 transition"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-orange-400 to-red-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-orange-400/60 transition disabled:opacity-50 border border-orange-300"
            >
              {loading ? "Enviando..." : "Enviar Código"}
            </button>
          </form>
        )}

        {/* RECUPERAR CONTRASEÑA - PASO 2 */}
        {tab === "recuperar" && recStep === 2 && (
          <form onSubmit={handleVerifyCode} className="space-y-4">
            <p className="text-cyan-100 text-sm font-semibold">Hemos enviado un código a tu correo</p>
            <div>
              <label className="block text-cyan-100 mb-2 font-semibold text-sm">Código de 6 dígitos</label>
              <input
                type="text"
                value={recCode}
                onChange={(e) => setRecCode(e.target.value)}
                placeholder="000000"
                maxLength="6"
                className="w-full px-4 py-3 bg-white/10 border border-cyan-300/60 rounded-xl text-white placeholder-cyan-200/50 focus:outline-none focus:border-cyan-300 focus:bg-white/20 focus:shadow-lg focus:shadow-cyan-400/30 transition text-center text-2xl tracking-widest font-bold"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-orange-400 to-red-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-orange-400/60 transition border border-orange-300"
            >
              Verificar Código
            </button>
          </form>
        )}

        {/* RECUPERAR CONTRASEÑA - PASO 3 */}
        {tab === "recuperar" && recStep === 3 && (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label className="block text-cyan-100 mb-2 font-semibold text-sm">Nueva Contraseña</label>
              <input
                type="password"
                value={recPass}
                onChange={(e) => setRecPass(e.target.value)}
                placeholder="Nueva contraseña segura"
                className="w-full px-4 py-3 bg-white/10 border border-cyan-300/60 rounded-xl text-white placeholder-cyan-200/50 focus:outline-none focus:border-cyan-300 focus:bg-white/20 focus:shadow-lg focus:shadow-cyan-400/30 transition"
              />
              <PasswordStrengthIndicator password={recPass} />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-green-400 to-cyan-500 text-gray-900 font-bold rounded-xl hover:shadow-lg hover:shadow-green-400/60 transition disabled:opacity-50 border border-green-300"
            >
              {loading ? "Actualizando..." : "Actualizar Contraseña"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
