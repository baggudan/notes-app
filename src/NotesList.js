function NotesList({ notes, addNote, deleteNote, selectedNoteId, setSelectedNoteId }) {
    return <div className="notes-sidebar">
        <div className="notes-sidebar-header">
            <h1>Заметки</h1>
        </div>
        <div className="notes-sidebar-notes">
            {notes.map((note) => (
            <div 
            key={note.id}
            className={ `notes-sidebar-note ${note.id === selectedNoteId && "active"}` } 
            onClick={() =>setSelectedNoteId(note.id)}>
                <div className="notes-sidebar-note-title">
                <strong>{note.title}</strong>
                <button onClick={() =>deleteNote(note.id)}>Удалить</button>
                </div>
                <div>
                    <p>{note.body && note.body.substr(0, 100) + "..."}</p>

                    <small className="note-meta">
                        Последнее изменение {new Date(note.lastModified).toLocaleDateString("ru-RU", {
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </small>
                </div>
            </div>
            ))}
        </div>
        <div className="notes-list-add">
            <button onClick={addNote}>Добавить заметку</button>
        </div>
    </div>;
}

export default NotesList;