import { TodoElement } from "./TodoElement";
import "../css/TodoList.css";

export function TodoList({ todos, deleteTask, toggleTask }) {
  return (
    <div className="todo-container">
      {todos.length === 0 ? (
        <div className="msg-box">
          <p className="msg">📝 No tasks yet. Add one to get started!</p>
        </div>
      ) : (
        <ul>
          {todos.map((todo) => {
            return (
              <TodoElement
                key={todo.id}
                todo={todo}
                deleteTask={deleteTask}
                toggleTask={toggleTask}
              />
            );
          })}
        </ul>
      )}
    </div>
  );
}
