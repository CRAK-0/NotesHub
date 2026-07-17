import { Router } from "express";
import verifyJWT from "../middleware/auth.middleware.js";
import { createNote, getNotes } from "../controllers/Note.controller.js";
import { get } from "mongoose";

const router = Router();

router.post("/", verifyJWT, createNote);

router.get("/", verifyJWT, getNotes);

export default router;
