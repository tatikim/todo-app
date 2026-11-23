import React, { useState } from "react";
export default function NewTaskForm(props) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) {
      return;
    }
    props.handleAddTask(text);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          className="new-todo"
          placeholder="What needs to be done?"
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
    </form>
  );
}
