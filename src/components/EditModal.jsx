import { useState } from "react";

function EditModal({ note, onSave, onCancel }) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...note,
      title,
      content,
      updated_at: new Date().toLocaleString(),
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Edit Catatan</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button type="submit">Simpan</button>
          <button type="button" onClick={onCancel}>
            Batal
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditModal;
