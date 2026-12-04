import axiosInstance from "./axiosInstance";

export const getAllOffres = async (params) => {
  const { data } = await axiosInstance.get("/api/offres", { params });
  return data;
};

export const getOffresAdmin = async () => {
  const { data } = await axiosInstance.get("/api/offres/admin");
  return data;
};

export const getOffreById = async (id) => {
  const { data } = await axiosInstance.get(`/api/offres/${id}`);
  return data;
};

export const postulerOffre = async (offreId) => {
  const { data } = await axiosInstance.post(`/api/offres/${offreId}/postuler`);
  return data;
};

export const createOffre = async (payload) => {
  const { data } = await axiosInstance.post("/api/offres", payload);
  return data;
};

export const getMesOffres = async () => {
  const { data } = await axiosInstance.get("/api/offres/mes-offres");
  return data;
};

export const updateOffre = async (id, payload) => {
  const { data } = await axiosInstance.put(`/api/offres/${id}`, payload);
  return data;
};

export const deleteOffre = async (id) => {
  const { data } = await axiosInstance.delete(`/api/offres/${id}`);
  return data;
};

export const getCandidatsForOffre = async (offreId) => {
  const { data } = await axiosInstance.get(`/api/offres/${offreId}/candidats`);
  return data;
};

export const triggerScoring = async (id, top) => {
  const { data } = await axiosInstance.post(`/api/offres/${id}/score`, null, {
    params: { top },
  });
  return data;
};

export const updateCandidatScore = async (offreId, candidatId, score) => {
  const { data } = await axiosInstance.put(
    `/api/offres/${offreId}/candidat/${candidatId}/score`,
    { score }
  );
  return data;
};

export const getCandidaturesUtilisateur = async (utilisateurId) => {
  const { data } = await axiosInstance.get(
    `/api/offres/candidats/utilisateur/${utilisateurId}`
  );
  return data;
};

export const envoyerOffresJour = async () => {
  const { data } = await axiosInstance.post("/api/offres/envoyer-offres-jour");
  return data;
};

export const selectionnerCandidat = async (payload) => {
  const { data } = await axiosInstance.post(
    "/api/offres/selectionner-candidat",
    payload
  );
  return data;
}; 