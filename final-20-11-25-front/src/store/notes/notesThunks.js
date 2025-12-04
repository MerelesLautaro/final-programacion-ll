// src/redux/notes/notesThunks.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchNotes = createAsyncThunk(
  "notes/fetchNotes",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/notes");
      return response.data;
    } catch (err) {
      const backendMessage = err.response?.data?.error || "Error al obtener notas";
      return rejectWithValue(backendMessage);
    }
  }
);

export const createNote = createAsyncThunk(
  "notes/createNote",
  async (content, { rejectWithValue }) => {
    try {
      const response = await api.post("/notes", { content });
      return response.data;
    } catch (err) {
      const backendMessage = err.response?.data?.error || "Error al crear nota";
      return rejectWithValue(backendMessage);
    }
  }
);

export const updateNote = createAsyncThunk(
  "notes/updateNote",
  async ({ id, content }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/notes/${id}`, { content });
      return response.data;
    } catch (err) {
      const backendMessage = err.response?.data?.error || "Error al actualizar nota";
      return rejectWithValue(backendMessage);
    }
  }
);

export const deleteNote = createAsyncThunk(
  "notes/deleteNote",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/notes/${id}`);
      return id;
    } catch (err) {
      const backendMessage = err.response?.data?.error || "Error al eliminar nota";
      return rejectWithValue(backendMessage);
    }
  }
);
