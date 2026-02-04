import { useState, useRef } from "react";
import ReactMarkdown from "react-markdown";

function NotesEditor ({selectedNoteId, updateNote}) {

    const [fontFamily, setFontFamily] = useState("inherit");
    const [fontSize, setFontSize] = useState(16);    
    const textareaRef = useRef(null);
    const updateNoteField = (key, value) => {
        updateNote({ 
            ...selectedNoteId,
            [key]: value,
            lastModified: Date.now()
        })
    };

    if (!selectedNoteId) {
        return <div className="no-note-selected"> 
        <h2>Заметка не выбрана</h2>
        <p>Выберите заметку или создайте новую</p> 
        </div>;
    }

    const onFormat = (type) => {
      if (!textareaRef.current) return;
      
      const textarea = textareaRef.current;

      const selectionStart  = textarea.selectionStart;
      const selectionEnd  = textarea.selectionEnd;

      if (selectionStart === selectionEnd) {
        alert("Выделите текст, чтобы применить форматирование!");
        return;
      }

      const selectedText = textarea.value.substring(selectionStart, selectionEnd);
        
      const formatSymbol  = type === "bold" ? "**" : type === "italic" ? "*" : "";

      const textBefore = textarea.value.substring(0, selectionStart);
      const textAfter = textarea.value.substring(selectionEnd);

      const updatedText = textBefore + formatSymbol + selectedText + formatSymbol + textAfter;

      updateNote({
        ...selectedNoteId,
        body: updatedText,
        lastModified: Date.now(),
      });
    };

    return <div className="notes-main">   
    <div className="note-editor">
        <input 
        type="text" 
        id="title" 
        value={selectedNoteId.title} 
        onChange={(e) => updateNoteField("title", e.target.value)} 
        autoFocus
        style={{ fontFamily: "inherit", fontSize: "2rem" }}
        />

        <div className="toolbar">
          <button onClick={() => onFormat("bold")}>B</button>
          <button onClick={() => onFormat("italic")}>I</button>
        </div>

        <div className="font-toolbar">
          <label>
            Шрифт:
            <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)}>
              <option value="inherit">Системный</option>
              <option value="Arial, sans-serif">Arial</option>
              <option value="'Courier New', monospace">Courier New</option>
              <option value="'Times New Roman', serif">Times New Roman</option>
            </select>
          </label>
        
          <label>
            Размер:
            <select value={fontSize} onChange={(e) => setFontSize(e.target.value)}>
              <option value={14}>14px</option>
              <option value={16}>16px</option>
              <option value={18}>18px</option>
              <option value={20}>20px</option>
              <option value={24}>24px</option>
            </select>
          </label>
        </div>        

        <textarea 
        id="body" 
        ref={textareaRef}
        placeholder="Введите содержимое заметки... " 
        value={selectedNoteId.body}
        onChange={(e) => updateNoteField("body", e.target.value)}
        style={{ fontFamily, fontSize: `${fontSize}px` }}
        />
    </div>

    <div className="note-preview" >
        <h1 className="note-preview-title">{selectedNoteId.title}</h1>
        <div className="note-content" style={{ fontFamily, fontSize: `${fontSize}px` }}>
            <ReactMarkdown>{selectedNoteId.body}</ReactMarkdown></div>
    </div>
    </div>
}

export default NotesEditor;