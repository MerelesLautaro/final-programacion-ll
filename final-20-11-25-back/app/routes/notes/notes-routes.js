import { Router } from "express";
import { NoteController } from "../../controllers/notes/notes-controller.js";
import { authMiddleware } from "../../middlewares/AuthMiddleware.js";

export const notesRouter = Router();

notesRouter.post("/", authMiddleware, NoteController.create);

notesRouter.get("/", authMiddleware, NoteController.getAll);

notesRouter.get("/:id", authMiddleware, NoteController.getById);

notesRouter.put("/:id", authMiddleware, NoteController.update);

notesRouter.delete("/:id", authMiddleware, NoteController.delete);
