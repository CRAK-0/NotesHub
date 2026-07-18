import api from "./api.js";

export const getNotes = async () => {
  const { data } = await api.get("/notes");
  return data;
};

export const createNote = async (notedata) => {
  const response = await api.post("/notes", notedata);
  return response.data;
};

export const updateNote = async (id, notedata) => {
  const response = await api.put(`/notes/${id}`, notedata);
  return response.data;
};

export const deleteNote = async (id) => {
  const response = await api.delete(`/notes/${id}`);
  return response.data;
};
