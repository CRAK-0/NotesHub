import NotesContext from "../context/NoteContext.jsx";
import { useContext } from "react";

const useNotes = () => {
  return useContext(NotesContext);
};
export default useNotes;
