import React, { useEffect, useState } from "react";
import useNotes from "../hooks/useNotes.js";

const CreateNoteModel = ({
  isOpen,
  setIsOpen,
  selectedNote,
  setSelectedNote,
}) => {
  if (!isOpen) {
    return null;
  }
  const { addNote, editNote, removeNote } = useNotes();
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedNote) {
        await editNote(selectedNote._id, formData);
      } else {
        await addNote(formData);
      }

      // Clear the form
      setFormData({
        title: "",
        content: "",
      });

      // Close the modal
      setSelectedNote(null);
      setIsOpen(false);
    } catch (error) {
      console.log(error);
    }
  };

  const closeModal = () => {
    setSelectedNote(null);
    setFormData({
      title: "",
      content: "",
    });
    setIsOpen(false);
  };

  const deleteHandle = async () => {
    try {
      if (selectedNote) {
        await removeNote(selectedNote._id);
      }

      closeModal();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (selectedNote) {
      setFormData({
        title: selectedNote.title,
        content: selectedNote.content,
      });
    } else {
      setFormData({
        title: "",
        content: "",
      });
    }
  }, [selectedNote]);

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-black rounded-2xl p-6 w-150 shadow-xl">
        <h1 className="text-3xl font-bold mb-6">Create Note</h1>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Enter Title"
            className="border-2 rounded-xl p-3 text-xl outline-none"
            value={formData.title}
            onChange={handleChange}
          />

          <textarea
            placeholder="Write your note..."
            rows={10}
            name="content"
            className="border-2 rounded-xl p-3 text-lg outline-none resize-none"
            value={formData.content}
            onChange={handleChange}
          />

          <div className="flex justify-end gap-4">
            <button
              onClick={closeModal}
              className="px-6 py-3 rounded-xl bg-gray-500 text-white font-semibold active:scale-95"
            >
              Cancel
            </button>

            <button
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold active:scale-95"
              type="submit"
            >
              Save
            </button>
            <button
              className="px-6 py-3 rounded-xl bg-red-600 text-white font-semibold active:scale-95"
              type="button"
              onClick={deleteHandle}
            >
              Delete
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateNoteModel;
