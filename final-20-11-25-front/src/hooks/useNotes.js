import { useSelector, useDispatch } from "react-redux";
import { fetchNotes, createNote, updateNote, deleteNote } from "../store/notes/notesThunks";
import { clearNotesError } from "../store/notes/notesSlice";

export const useNotes = () => {
  const dispatch = useDispatch();
  const { notes, loading, error } = useSelector((state) => state.notes);

  const getNotes = () => dispatch(fetchNotes());
  const addNote = (content) => dispatch(createNote(content));
  const editNote = (id, content) => dispatch(updateNote({ id, content }));
  const removeNote = (id) => dispatch(deleteNote(id));
  const clearError = () => dispatch(clearNotesError());

  return { notes, loading, error, getNotes, addNote, editNote, removeNote, clearError };
};
