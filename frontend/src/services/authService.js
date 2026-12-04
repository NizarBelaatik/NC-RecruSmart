import axiosInstance from "./axiosInstance";

export const login = async (email, password) => {
  const { data } = await axiosInstance.post("/api/auth/login", { email, password });
  return data;
};

export const register = async (payload) => {
  const { data } = await axiosInstance.post("/api/auth/register", payload);
  return data;
};

export const getProfile = async () => {
  const { data } = await axiosInstance.get("/api/auth/me");
  return data;
};

export const updateMe = async (payload) => {
  const { data } = await axiosInstance.put("/api/auth/me", payload);
  return data;
};

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);
  const { data } = await axiosInstance.post("/api/auth/me/image", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const sendOtp = async (email) => {
  const { data } = await axiosInstance.post("/api/auth/send-otp", { email });
  return data;
};

export const verifyOtp = async (email, code) => {
  const { data } = await axiosInstance.post("/api/auth/verify-otp", { email, code });
  return data;
};

export const forgotPassword = async (email) => {
  const { data } = await axiosInstance.post("/api/auth/forgot-password", { email });
  return data;
};

export const resetPassword = async (payload) => {
  const { data } = await axiosInstance.post("/api/auth/reset-password", payload);
  return data;
};

export const refreshToken = async (token) => {
  const { data } = await axiosInstance.post("/api/auth/refresh-token", { refreshToken: token });
  return data;
};

export const getUsers = async () => {
  const { data } = await axiosInstance.get("/api/auth/users");
  return data;
};

export const getUserById = async (id) => {
  const { data } = await axiosInstance.get(`/api/auth/users/${id}`);
  return data;
};

export const updateUser = async (id, payload) => {
  const { data } = await axiosInstance.put(`/api/auth/users/${id}`, payload);
  return data;
};

export const toggleBanUser = async (id) => {
  const { data } = await axiosInstance.put(`/api/auth/users/${id}/ban`);
  return data;
};

export const logout = async () => {
  await axiosInstance.post("/api/auth/logout");
  localStorage.removeItem("jwt");
};