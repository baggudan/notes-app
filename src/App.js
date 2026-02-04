import { useEffect, useState } from 'react';
import uuid from 'react-uuid';
import './App.css';
import NotesList from './NotesList';
import NotesEditor from './NotesEditor';

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    if (saved) {
      return JSON.parse(saved);
    }

    return [
      {
        id: uuid(),
        title: "Первая заметка",
        body: "Это ваша первая заметка!",
        lastModified: Date.now(),
      }
    ]
  });
  const [selectedNoteId, setSelectedNoteId] = useState(false);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  
  const addNote = () => {
    const newNote = {
      id: uuid(),
      title: "Заметка без названия",
      body: "",
      lastModified: Date.now(),
    };
    setNotes([newNote, ...notes]);
  }

  const  updateNote = (updatedNote) => {
    const updatedNotesArray = notes.map((note) => {
      if(note.id === selectedNoteId) {
        return updatedNote; 
      }
      return note;
    })
    setNotes(updatedNotesArray);
  }
  
  const deleteNote = (idToDelete) => {
    setNotes(notes.filter((note) => note.id !== idToDelete));
  }

  const getActiveNote = () => {
    return notes.find((note) => note.id === selectedNoteId);
  }

  return (
    <div className="notes-app">
      <NotesList notes={notes} 
      addNote={addNote} 
      deleteNote={deleteNote} 
      selectedNoteId={selectedNoteId}
      setSelectedNoteId={setSelectedNoteId}
      />
      <NotesEditor selectedNoteId={getActiveNote()} updateNote={updateNote} />
    </div>
  );
}

export default App;
