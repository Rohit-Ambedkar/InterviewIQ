import axios from "axios";

const API = axios.create({
  baseURL: "http://10.102.145.171:5000/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;