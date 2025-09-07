import axios from "axios";

// Exemple d'utilisation
const api = axios.create({
  baseURL: "http://localhost:8080/api", // ou ton URL backend
});

export default api;
