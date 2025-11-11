// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000", // backend url
  timeout: 20000, // avoid ECONNABORTED
});

export default api;
