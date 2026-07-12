import { Router } from "express";
import verifyJWT from "../middleware/auth.middleware.js";
import { createNote } from "../controllers/Note.controller.js";

const router = Router();

router.post("/", verifyJWT, createNote);

export default router;
