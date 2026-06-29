import axios from "axios";
import { getAdminToken } from "../utils/adminAuth.js";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

const getAuthHeader = () => {
  const token = getAdminToken();

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const loginAdmin = async (loginData) => {
  const response = await api.post("/admin/login", loginData);
  return response.data;
};

export const createLead = async (leadData) => {
  const response = await api.post("/leads", leadData);
  return response.data;
};

export const getLeads = async () => {
  const response = await api.get("/leads", getAuthHeader());
  return response.data;
};

export const updateLeadStatus = async (id, data) => {
  const payload = typeof data === "string" ? { status: data } : data;

  const response = await api.put(`/leads/${id}`, payload, getAuthHeader());
  return response.data;
};

export const deleteLead = async (id) => {
  const response = await api.delete(`/leads/${id}`, getAuthHeader());
  return response.data;
};