import React, { useState } from "react";
import useNotes from "../hooks/useNotes.js";
import CreateNoteModel from "../components/CreateNoteModel.jsx";
import useAuth from "../hooks/useAuth.js";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

const Dashboard = () => {
  const { notes, loading, error, fetchNotes } = useNotes();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [search, setSearch] = useState("");

  const { logout } = useAuth();
  const navigate = useNavigate();

  const filteredNotes = notes.filter((note) => {
    return (
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
    );
  });
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="h-screen bg-zinc-950 text-white flex flex-col">
      {/* Navbar */}
      <nav className="h-20 border-b border-zinc-700 flex items-center justify-between px-8">
        <h1 className="text-3xl font-bold text-blue-500">NotesHub</h1>
        <input
          type="text"
          placeholder="Search Notes..."
          className="w-100 ml-10 px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-700 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex items-center gap-5">
          <button className="h-12 w-12 rounded-full bg-blue-500 font-bold">
            U
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl border border-red-400 transition-all duration-200 active:scale-95 shadow-lg"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </nav>

      {/* Main */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-72 border-r border-zinc-700 p-6">
          <button
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition"
            onClick={() => setIsOpen(true)}
          >
            + New Note
          </button>

          <h2 className="text-xl font-semibold mt-10">My Notes</h2>
        </aside>

        {/* Notes Section */}
        <main className="flex-1 p-8 overflow-y-auto">
          <h1 className="text-4xl font-bold mb-8">Welcome Back 👋</h1>

          <div className="grid grid-cols-3 gap-6">
            {filteredNotes.map((note) => (
              <div
                key={note._id}
                className="bg-zinc-900 rounded-2xl p-5 border border-zinc-700 hover:border-blue-500 transition cursor-pointer"
                onClick={() => {
                  setSelectedNote(note);
                  setIsOpen(true);
                }}
              >
                <h2 className="text-2xl font-semibold">{note.title}</h2>

                <p className="text-zinc-400 mt-4 line-clamp-4">
                  {note.content}
                </p>

                <p className="text-sm text-zinc-500 mt-6">
                  Updated: {new Date(note.updatedAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </main>
      </div>
      <CreateNoteModel
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        selectedNote={selectedNote}
        setSelectedNote={setSelectedNote}
      />
    </div>
  );
};

export default Dashboard;
