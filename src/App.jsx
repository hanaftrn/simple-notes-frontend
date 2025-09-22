import { useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import EditModal from "./components/EditModal";
import "./index.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);

  const addNote = (note) => {
    setNotes([
      ...notes,
      { ...note, id: Date.now(), created_at: new Date().toLocaleString(), updated_at: new Date().toLocaleString() }
    ]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleEdit = (note) => {
    setEditingNote(note);
  };

  const handleSave = (updatedNote) => {
    setNotes(notes.map((note) => (note.id === updatedNote.id ? updatedNote : note)));
    setEditingNote(null);
  };

  return (
    <div className="container">
      <h1>📝 Simple Notes</h1>
      <NoteForm addNote={addNote} />
      <NoteList notes={notes} deleteNote={deleteNote} updateNote={handleEdit} />

      {editingNote && (
        <EditModal
          note={editingNote}
          onSave={handleSave}
          onCancel={() => setEditingNote(null)}
        />
      )}
    </div>
  );
}

export default App;
