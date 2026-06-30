import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);

  // Add or Update Note
  const submitHandler = (e) => {
    e.preventDefault();

    if (title.trim() === "" || detail.trim() === "") {
      alert("Please fill all fields!");
      return;
    }

    if (editId !== null) {
      // Update Existing Note
      const updatedNotes = notes.map((note) =>
        note.id === editId
          ? { ...note, title: title, detail: detail }
          : note
      );

      setNotes(updatedNotes);
      setEditId(null);
    } else {
      // Add New Note
      const newNote = {
        id: Date.now(),
        title,
        detail,
      };

      setNotes([...notes, newNote]);
    }

    // Clear Form
    setTitle("");
    setDetail("");
  };

  // Edit Note
  const editNote = (id) => {
    const note = notes.find((note) => note.id === id);

    setTitle(note.title);
    setDetail(note.detail);
    setEditId(id);
  };

  // Delete Note
  const deleteNote = (id) => {
    const filteredNotes = notes.filter((note) => note.id !== id);
    setNotes(filteredNotes);

    // If the deleted note was being edited
    if (editId === id) {
      setTitle("");
      setDetail("");
      setEditId(null);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white lg:flex">
      {/* Left Side */}
      <form
        onSubmit={submitHandler}
        className="flex flex-col gap-5 p-10 lg:w-1/2"
      >
        <h1 className="text-3xl font-bold">
          {editId ? "Edit Note" : "Add Note"}
        </h1>

        <input
          type="text"
          placeholder="Enter Note Heading"
          className="border-2 rounded px-5 py-2 outline-none bg-transparent"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write Details"
          className="border-2 rounded px-5 py-2 h-32 outline-none bg-transparent resize-none"
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
        />

        <button
          type="submit"
          className="bg-white text-black py-2 rounded font-semibold hover:bg-gray-300 transition"
        >
          {editId ? "Update Note" : "Add Note"}
        </button>
      </form>

      {/* Right Side */}
      <div className="lg:w-1/2 p-10 lg:border-l border-gray-700">
        <h1 className="text-3xl font-bold">Recent Notes</h1>

        <div className="flex flex-wrap gap-5 mt-6">
          {notes.length === 0 ? (
            <h2 className="text-gray-400">No Notes Available</h2>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                className="bg-white text-black rounded-xl p-4 w-72 shadow-lg"
              >
                <h2 className="text-xl font-bold">{note.title}</h2>

                <p className="mt-2">{note.detail}</p>

                <div className="flex gap-3 mt-5">
                  <button
                    onClick={() => editNote(note.id)}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteNote(note.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default App;