import { useRef } from "react";
import "./App.css";
import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const refreshRef = useRef(null);

  return (
    <>
      <Header />
      <div className="container">
        <NoteForm onAdd={() => refreshRef.current()} />
        <NoteList setRefresh={(fn) => (refreshRef.current = fn)} />
      </div>
    </>
  );
}

export default App;
