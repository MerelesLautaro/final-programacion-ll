import { useNotes } from "../hooks/useNotes";
import { useAuth } from "../hooks/useAuth";
import { NoteItem } from "../components/notes/NoteItem";
import { NoteForm } from "../components/notes/NoteForm";
import { Loader } from "../components/common/Loader";
import { useNavigate } from "react-router-dom";

const NotesPage = () => {
  const navigate = useNavigate();
  const { notes, loading: loadingNotes, addNote: createNote, removeNote: deleteNote } = useNotes();
  const { logout, user } = useAuth();

  const handleEdit = (note) => {
    navigate(`/notes/${note.id}`, { state: note });
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">
          Mis Notas ({user?.email})
        </h2>
        <button
          onClick={logout}
          className="px-3 py-1 bg-red-600 text-white rounded-md"
        >
          Salir
        </button>
      </div>

      <NoteForm onSubmit={createNote} />

      {loadingNotes ? (
        <Loader />
      ) : (
        notes.map((n) => (
          <NoteItem
            key={n.id}
            note={n}
            onEdit={handleEdit}
            onDelete={deleteNote}
          />
        ))
      )}
    </div>
  );
};

export default NotesPage;
