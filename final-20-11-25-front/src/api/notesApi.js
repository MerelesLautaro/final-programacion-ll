import api from "./axios";

export const getNotesRequest = () => api.get("/notes");

export const getNoteByIdRequest = (id) => api.get(`/notes/${id}`);

export const createNoteRequest = (data) => api.post("/notes", data);

export const updateNoteRequest = (id, data) => api.put(`/notes/${id}`, data);

export const deleteNoteRequest = (id) => api.delete(`/notes/${id}`);
