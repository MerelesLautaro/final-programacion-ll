import React, { useState, useEffect } from "react";
import { Button } from "../common/Button";

export const NoteForm = ({ onSubmit, initialValue = "" }) => {
  const [content, setContent] = useState("");

  useEffect(() => {
    setContent(initialValue);
  }, [initialValue]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit(content);
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <textarea
        className="w-full p-2 border rounded-md"
        placeholder="Escribe una nota..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <Button type="submit" className="mt-2 w-full">
        Guardar
      </Button>
    </form>
  );
};
