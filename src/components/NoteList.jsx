import { useState } from "react";
import EditModal from "./EditModal";

function NoteList({ notes, deleteNote, updateNote }) {
  const [editingNote, setEditingNote] = useState(null);

  const handleSave = (updatedNote) => {
    updateNote(updatedNote.id, {
      title: updatedNote.title,
      content: updatedNote.content,
    });
    setEditingNote(null);
  };

  return (
    <div className="note-list">
      {notes.map((note) => (
        <div key={note.id} className="note-item">
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <small>
            Dibuat: {note.created_at} | Update: {note.updated_at}
          </small>
          <br />
          <button onClick={() => setEditingNote(note)}>Edit</button>
          <button onClick={() => deleteNote(note.id)}>Hapus</button>
        </div>
      ))}

      {/* Modal muncul kalau editingNote tidak null */}
      {editingNote && (
        <EditModal
          note={editingNote}
          onClose={() => setEditingNote(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default NoteList;
