import axios from "axios";

// Ek custom Axios instance bana rahe hain taaki har component mein URL aur credentials repeat na karne padein
const api = axios.create({
  baseURL: "http://localhost:5000/api", // Tumhare backend ka base address
  withCredentials: true, // SABSE ZAROORI: Har request ke saath HttpOnly JWT cookie bhejne aur receive karne ke liye
});

export default api;