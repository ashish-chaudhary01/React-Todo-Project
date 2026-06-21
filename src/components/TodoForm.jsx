import { useState } from "react";
import "../css/TodoForm.css";

export function TodoForm({ addTask }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    addTask(input);
    setInput("");
  };
  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        className="input-box"
        type="text"
        placeholder="✏️ Add a new task..."
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
        }}
      />
      <button type="submit" className="addbtn">
        Add
      </button>
    </form>
  );
}
