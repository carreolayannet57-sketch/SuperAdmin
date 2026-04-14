import { useState } from 'react';
import { registrarUsuario } from '../services/usuarios';

const Registro = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nuevoUsuario = { nombre, email, password };

    try {
      const resultado = await registrarUsuario(nuevoUsuario);
      alert("Usuario registrado correctamente");
      console.log(resultado);
    } catch (error) {
      alert("Error al registrar usuario");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Registrar</button>
    </form>
  );
};

export default Registro;
