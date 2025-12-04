import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useNotes } from "../hooks/useNotes";
import { NoteForm } from "../components/notes/NoteForm";
import { useEffect, useState } from "react";

const NoteDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { notes, editNote } = useNotes(); 

  const [note, setNote] = useState(null);

  useEffect(() => {
    const loadNote = () => {
      if (location.state) {
        setNote(location.state);
      } else {
        const found = notes.find((n) => n.id === parseInt(id));
        if (found) setNote(found);
      }
    };

    loadNote();
  }, [id, notes, location.state]);

  const handleEdit = async (content) => {
    await editNote(note.id, content);
    navigate("/notes");
  };

  if (!note) return <p className="p-4">Nota no encontrada...</p>;

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">Editar Nota</h2>

      <NoteForm onSubmit={handleEdit} initialValue={note.content} />

      <button
        onClick={() => navigate("/notes")}
        className="mt-4 px-3 py-1 bg-gray-600 text-white rounded-md"
      >
        Volver
      </button>
    </div>
  );
};

export default NoteDetailPage;
