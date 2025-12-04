import React from "react";

export const NoteItem = ({ note, onEdit, onDelete }) => {
  return (
    <div className="border p-4 rounded-md bg-gray-50 flex justify-between items-center mb-3">
      <p>{note.content}</p>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(note)}
          className="px-3 py-1 bg-yellow-500 text-white rounded-md"
        >
          Editar
        </button>

        <button
          onClick={() => onDelete(note.id)}
          className="px-3 py-1 bg-red-600 text-white rounded-md"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};
