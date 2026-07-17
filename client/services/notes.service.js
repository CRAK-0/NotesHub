import api from "./api.js";

export const getNotes = async () => {
  const { data } = await api.get("/notes");
  return data;
};

export const createNote = async (notedata) => {
  const response = await api.post("/notes", notedata);
  return response.data;
};
