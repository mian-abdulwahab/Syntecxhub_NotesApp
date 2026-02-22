import React, { useEffect, useRef } from "react"; // 1. Import hooks
import "./notes.css";

const CreateNote = ({
  inputText,
  setInputText,
  saveHandler,
  cancelHandler,
  isEditing,
}) => {
  const char = 100;
  const charLimit = char - inputText.length;

  // 2. Create the reference
  const textAreaRef = useRef(null);

  // 3. Focus the textarea when the component mounts
  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.focus();
    }
  }, []); // Runs once when the component is created

  return (
    <div className="note">
      <textarea
        ref={textAreaRef} // 4. Attach the reference here
        cols={10}
        rows={5}
        placeholder="Start Writing Your Note"
        value={inputText}
        maxLength={100}
        onChange={(e) => setInputText(e.target.value)}
      ></textarea>

      <div className="note_footer">
        <span className="label">{charLimit} Left</span>
        <div className="note_buttons">
          {/* Show Cancel button only during editing */}
          {isEditing && (
            <button
              className="note_save"
              onClick={cancelHandler}
              style={{ marginRight: "5px", background: "#e74c3c" }}
            >
              Cancel
            </button>
          )}
          <button className="note_save" onClick={saveHandler}>
            {isEditing ? "Update" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateNote;
