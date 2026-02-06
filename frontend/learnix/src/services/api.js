import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081",
});

export const loginUser = (data) =>
  API.post("/api/user/login", data);

export const saveSkills = (id, data) =>
  API.post(`/api/user/${id}/skills`, data);

export const getDashboard = (id) =>
  API.get(`/api/user/${id}/dashboard`);

export const completeSession = (id) =>
  API.post(`/api/user/${id}/complete-session`);

export const getLeaderboard = () =>
  API.get("/api/leaderboard");
