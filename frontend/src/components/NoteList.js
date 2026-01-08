import { useEffect, useState } from "react";
import NoteItem from "./NoteItem";
import { fetchNotes, deleteNote } from "../services/noteService";
import "../styles/NoteList.css";

const NoteList = ({ setRefresh }) => {
  const [notes, setNotes] = useState([]);

  const loadNotes = async () => {
    const data = await fetchNotes();
    setNotes(data);
  };

  useEffect(() => {
    loadNotes();
    setRefresh(loadNotes);
  }, []);

  const handleDelete = async (id) => {
    await deleteNote(id);
    loadNotes();
  };

  return (
    <div className="note-list">
      {notes.map(note => (
        <NoteItem
          key={note._id}
          note={note}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default NoteList;
