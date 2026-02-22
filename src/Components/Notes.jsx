import React, { useEffect, useState } from "react";
import CreateNote from "./CreateNote";
import "./notes.css";
import Note from "./Note";
import { v4 as uuid } from "uuid";

const Notes = () => {
  const [notes, setNotes] = useState(() => {
    const savedData = JSON.parse(localStorage.getItem("Notes"));
    return savedData || [];
  });

  const [inputText, setInputText] = useState("");
  const [editToggle, setEditToggle] = useState(null);

  const editHandler = (id, text) => {
    setEditToggle(id);
    setInputText(text);
  };

  const saveHandler = () => {
    if (!inputText.trim()) return;

    if (editToggle) {
      setNotes(
        notes.map((note) =>
          note.id === editToggle ? { ...note, text: inputText } : note,
        ),
      );
    } else {
      setNotes((prevNotes) => [
        ...prevNotes,
        {
          id: uuid(),
          text: inputText,
        },
      ]);
    }
    setInputText("");
    setEditToggle(null);
  };

  const cancelHandler = () => {
    setEditToggle(null);
    setInputText("");
  };

  const deleteHandler = (id) => {
    const newNotes = notes.filter((n) => n.id !== id);
    setNotes(newNotes);
  };

  useEffect(() => {
    window.localStorage.setItem("Notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <div className="notes">
      {notes.map((note) =>
        editToggle === note.id ? (
          <CreateNote
            key={note.id}
            inputText={inputText}
            setInputText={setInputText}
            cancelHandler={cancelHandler}
            saveHandler={saveHandler}
            isEditing={true}
          />
        ) : (
          <Note
            key={note.id}
            id={note.id}
            text={note.text}
            editHandler={editHandler}
            deleteHandler={deleteHandler}
          />
        ),
      )}

      {editToggle === null && (
        <CreateNote
          inputText={inputText}
          setInputText={setInputText}
          saveHandler={saveHandler}
          isEditing={false}
        />
      )}
    </div>
  );
};

export default Notes;
