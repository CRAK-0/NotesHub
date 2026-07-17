import Note from "../models/Note.model.js";
import mongoose from "mongoose";

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const fields = [title, content];

    if (fields.some((field) => !field || field.trim() === "")) {
      // Send error response
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const note = await Note.create({
      title,
      content,
      owner: req.user._id,
    });

    if (!note) {
      return res.status(500).json({
        message: "Failed to create note",
      });
    }

    return res.status(201).json({
      message: "Note created successfully",
      note,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getNotes = async (req, res) => {
  try {
    const { search = "", page = 1, limit = 10 } = req.query;

    const pageNumber = Number(page);
    const limitNumber = Math.min(Number(limit), 100);

    const filter = {
      owner: req.user._id,
    };

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    const notes = await Note.find(filter)
      .sort({ updatedAt: -1 })
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber);

    const totalNotes = await Note.countDocuments(filter);

    const totalPages = Math.ceil(totalNotes / limitNumber);

    return res.status(200).json({
      message: "Successfully loaded notes",
      notes,
      currentPage: pageNumber,
      totalPages,
      totalNotes,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server Error",
    });
  }
};

const getNotesById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    if (!note.owner.equals(req.user._id)) {
      return res.status(403).json({
        message: "Unauthorized access",
      });
    }

    return res.status(200).json({
      message: "Note fetched successfully",
      note,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateNote = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    if (!note.owner.equals(req.user._id)) {
      return res.status(403).json({
        message: "Unauthorized access",
      });
    }

    const { title, content } = req.body;

    if (title !== undefined) {
      note.title = title;
    }

    if (content !== undefined) {
      note.content = content;
    }

    await note.save();

    return res.status(200).json({
      message: "Updated the Note",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid note ID",
      });
    }

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    if (!note.owner.equals(req.user._id)) {
      return res.status(403).json({
        message: "Unauthorized access",
      });
    }

    await note.deleteOne();

    return res.status(200).json({
      message: "Note deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export { createNote, getNotes, getNotesById, updateNote, deleteNote };
