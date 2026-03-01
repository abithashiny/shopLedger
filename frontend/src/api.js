import axios from "axios";

const API = axios.create({
  baseURL: "https://shopledger-7cnx.onrender.com/api",
});

export default API;