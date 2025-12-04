import prisma from "../../config/prisma-client.js";
import { NotFound } from "../../exception/notFound.js";

export const NoteService = {

  async createNote(userId, body) {
    const { content } = body;

    const note = await prisma.note.create({
      data: {
        content,
        userId
      }
    });

    return note;
  },

  async getUserNotes(userId) {
    const notes = await prisma.note.findMany({
      where: {
        userId
      }
    });

    return notes;
  },

  async getNoteById(userId, noteId) {
    const note = await prisma.note.findFirst({
      where: {
        id: noteId,
        userId
      }
    });

    if (!note) {
      throw new NotFound();
    }

    return note;
  },

  async updateNote(userId, noteId, body) {
    await this.getNoteById(userId, noteId);

    const updated = await prisma.note.update({
      where: { id: noteId },
      data: body
    });

    return updated;
  },

  async deleteNote(userId, noteId) {
    await this.getNoteById(userId, noteId);

    await prisma.note.delete({
      where: { id: noteId }
    });

    return { message: "Nota eliminada con éxito" };
  }

};