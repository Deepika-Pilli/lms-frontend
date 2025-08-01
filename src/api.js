import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const registerUser = (userData) => axios.post(`${API_URL}/register`, userData);
export const loginUser = (userData) => axios.post(`${API_URL}/login`, userData);


