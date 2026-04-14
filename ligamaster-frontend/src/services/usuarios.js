import axios from 'axios';

const API_URL = "http://localhost:3000";

export const registrarUsuario = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/usuarios`, data);
    return response.data;
  } catch (error) {
    console.error("Error en el servidor:", error);
    throw error;
  }
};
