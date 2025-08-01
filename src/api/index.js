// frontend/src/api/index.js
import axios from "axios";

// Make sure you have this set in .env: VITE_API_URL=http://localhost:5000/api
const API_URL = import.meta.env.VITE_API_URL;

export const registerUser = async (userData) => {
  try {
    const res = await axios.post(`${API_URL}/register`, userData);
    return res.data;
  } catch (error) {
    console.error("Registration failed:", error.response?.data || error.message);
    throw error; // re-throw to handle in component
  }
};
