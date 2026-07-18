import { createContext } from "react";
import { useState } from "react";
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../services/notes.service.js";
import { useEffect } from "react";

const NotesContext = createContext();

function NoteProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getNotes();

      setNotes(data.notes);
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message);
      } else {
        setError("Network Error");
      }
    } finally {
      setLoading(false);
    }
  };

  const addNote = async (noteData) => {
    try {
      setError("");
      const data = await createNote(noteData);
      await fetchNotes();

      return data;
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message);
      } else {
        setError("Network Error");
      }

      throw error;
    }
  };

  const editNote = async (id, noteData) => {
    try {
      setError("");
      const data = await updateNote(id, noteData);
      await fetchNotes();

      return data;
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message);
      } else {
        setError("Network Error");
      }

      throw error;
    }
  };

  const removeNote = async (id) => {
    try {
      setError("");
      const data = await deleteNote(id);
      await fetchNotes();
      return data;
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message);
      } else {
        setError("Network Error");
      }
      throw error;
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <NotesContext.Provider
      value={{
        notes,
        loading,
        error,
        fetchNotes,
        addNote,
        editNote,
        removeNote,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export { NoteProvider };
export default NotesContext;
