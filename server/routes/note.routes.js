import { Router } from "express";
import verifyJWT from "../middleware/auth.middleware.js";
import {
  createNote,
  getNotes,
  updateNote,
  getNotesById,
  deleteNote,
} from "../controllers/Note.controller.js";

const router = Router();

router.post("/", verifyJWT, createNote);

router.get("/", verifyJWT, getNotes);

router.get("/:id", verifyJWT, getNotesById);

router.put("/:id", verifyJWT, updateNote);

router.delete("/:id", verifyJWT, deleteNote);

export default router;
