import axios from "axios";

const BASE_URL = "http://10.69.184.247:3000"; // you can change the ip address

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
});

export const signupRequest = (name, email, password, confirmPassword) =>
  api.post("/signup", { name, email, password, confirmPassword });

export const loginRequest = (email, password) =>
  api.post("/login", { email, password });

export const profileRequest = (token) =>
  api.get("/profile", {
    headers: { Authorization: `Bearer ${token}` },
  });

export default api;
