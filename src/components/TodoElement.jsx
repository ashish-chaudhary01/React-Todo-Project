import { ImCheckboxUnchecked } from "react-icons/im";
import { MdDeleteOutline } from "react-icons/md";
import { FaRegCheckSquare } from "react-icons/fa";
import "../css/TodoElement.css";

export function TodoElement({ todo, deleteTask, toggleTask }) {
  return (
    <li
      onClick={() => {
        toggleTask(todo?.id);
      }}
    >
      <button className="togglebtn">
        {todo?.completed ? <FaRegCheckSquare /> : <ImCheckboxUnchecked />}
      </button>
      <span
        className="todo"
        style={{
          overflowWrap: "break-word",
          wordBreak: "break-word",
          ...(todo.completed && { textDecoration: "line-through" }),
        }}
      >
        {todo.text}
      </span>
      <button
        className="dtbtn"
        onClick={(e) => {
          e.stopPropagation();
          deleteTask(todo.id);
        }}
      >
        <MdDeleteOutline />
      </button>
    </li>
  );
}
