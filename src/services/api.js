import axios from "axios";

// Sesuaikan URL dengan backend Laravel kamu
const api = axios.create({
  baseURL: "http://localhost:8000/api", 
});

export default api;
