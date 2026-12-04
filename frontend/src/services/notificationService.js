import axiosInstance from "./axiosInstance";

export const getNotifications = async () => {
  const { data } = await axiosInstance.get("/api/notifications");
  return data;
}; 