import { NoteService } from "../../services/notes/note-service.js";

export const NoteController = {

  async create(req, res, next) {
    try {
      const note = await NoteService.createNote(req.user.id, req.body);
      return res.status(201).json(note);
    } catch (err) {
      next(err);
    }
  },

  async getAll(req, res, next) {
    try {
      const notes = await NoteService.getUserNotes(req.user.id);
      return res.status(200).json(notes);
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const note = await NoteService.getNoteById(
        req.user.id,
        parseInt(req.params.id)
      );
      return res.status(200).json(note);
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const note = await NoteService.updateNote(
        req.user.id,
        parseInt(req.params.id),
        req.body
      );
      return res.status(200).json(note);
    } catch (err) {
      next(err);
    }
  },

  async delete(req, res, next) {
    try {
      const response = await NoteService.deleteNote(
        req.user.id,
        parseInt(req.params.id)
      );
      return res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  }

};
