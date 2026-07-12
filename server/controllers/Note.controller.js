import Note from "../models/Note.model.js";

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

export { createNote };
