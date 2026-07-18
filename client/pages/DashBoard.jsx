import React, { useState } from "react";
import useNotes from "../hooks/useNotes.js";
import CreateNoteModel from "../components/CreateNoteModel.jsx";

const Dashboard = () => {
  const { notes, loading, error, fetchNotes } = useNotes();

  const [isOpen, setIsOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  return (
    <div className="h-screen bg-zinc-950 text-white flex flex-col">
      {/* Navbar */}
      <nav className="h-20 border-b border-zinc-700 flex items-center justify-between px-8">
        <h1 className="text-3xl font-bold text-blue-500">NotesHub</h1>

        <div className="flex items-center gap-5">
          <input
            type="text"
            placeholder="Search Notes..."
            className="w-80 px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-700 outline-none"
          />

          <button className="h-12 w-12 rounded-full bg-blue-500 font-bold">
            U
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
            {notes.map((note) => (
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
