import { useState } from "react";
import { createNote } from "../services/noteService";
import "../styles/NoteForm.css";

const NoteForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    await createNote({ title, content });
    onAdd(); // reload notes

    setTitle("");
    setContent("");
  };

  return (
    <form className="note-form" onSubmit={submitHandler}>
      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={e => setContent(e.target.value)}
        required
      />

      <button>Add Note</button>
    </form>
  );
};

export default NoteForm;
