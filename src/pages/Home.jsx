import { useEffect, useState } from "react";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";

function Home() {
  const [notes, setNotes] = useState([]);

  // Ambil data dari API Laravel
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/notes")
      .then((res) => res.json())
      .then((data) => setNotes(data));
  }, []);

  const addNote = (note) => {
    fetch("http://127.0.0.1:8000/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(note),
    })
      .then((res) => res.json())
      .then((newNote) => setNotes([...notes, newNote]));
  };

  const deleteNote = (id) => {
    fetch(`http://127.0.0.1:8000/api/notes/${id}`, {
      method: "DELETE",
    }).then(() => setNotes(notes.filter((note) => note.id !== id)));
  };

  const updateNote = (id, updatedNote) => {
    fetch(`http://127.0.0.1:8000/api/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedNote),
    })
      .then((res) => res.json())
      .then((data) => {
        setNotes(notes.map((note) => (note.id === id ? data : note)));
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Simple Notes</h1>
      <NoteForm addNote={addNote} />
      <NoteList notes={notes} deleteNote={deleteNote} updateNote={updateNote} />
    </div>
  );
}

export default Home;
