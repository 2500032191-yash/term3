import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8082/api"
});

export const createReport = (data) => API.post("/reports", data);
export const getReports = () => API.get("/reports");