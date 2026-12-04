import axiosInstance from "./axiosInstance";

export const uploadCv = async (file) => {
  const formData = new FormData();
  formData.append("fichier", file);
  const { data } = await axiosInstance.post("/api/candidats/cv", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const candidature = async (offreId) => {
  const { data } = await axiosInstance.post(
    "/api/candidats/candidature",
    null,
    { params: { offreId } }
  );
  return data;
};

export const remplirCv = async (payload) => {
  const { data } = await axiosInstance.post("/api/candidats/remplir-cv", payload);
  return data;
};

export const updateProfil = async (payload) => {
  const { data } = await axiosInstance.put(
    "/api/candidats/mettre-a-jour-profil",
    payload
  );
  return data;
};

export const updateCv = async (file) => {
  const formData = new FormData();
  formData.append("fichier", file);
  const { data } = await axiosInstance.put("/api/candidats/cv", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const getAllProfils = async () => {
  const { data } = await axiosInstance.get("/api/candidats/profils");
  return data;
};

export const getProfilById = async (id) => {
  const { data } = await axiosInstance.get(`/api/candidats/profil/${id}`);
  return data;
};

export const getProfil = async () => {
  const { data } = await axiosInstance.get("/api/candidats/profil");
  return data;
};