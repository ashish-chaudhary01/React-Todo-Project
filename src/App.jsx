import { useEffect, useState } from "react";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import "./App.css";

// Helper functions outside component
const getTaskFromLocalStorage = () => {
  const rawData = localStorage.getItem("data");
  if (!rawData) return [];
  return JSON.parse(rawData);
};

const setTaskToStorage = (todos) => {
  localStorage.setItem("data", JSON.stringify(todos));
};

function App() {
  const [todos, setTodos] = useState(() => {
    return getTaskFromLocalStorage();
  });

  //add task function
  const addTask = (text) => {
    if (todos.some((todo) => todo.text === text)) return;
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos([...todos, newTodo]);
  };

  // delete task function
  const deleteTask = (id) => {
    setTodos(
      todos.filter((todo) => {
        return todo.id !== id;
      }),
    );
  };

  // toggle task(check/uncheck) function
  const toggleTask = (id) => {
    setTodos(
      todos.map((todo) => {
        return todo?.id === id ? { ...todo, completed: !todo.completed } : todo;
      }),
    );
  };

  useEffect(() => {
    setTaskToStorage(todos);
  }, [todos]);

  return (
    <div className="wrapper">
      <header>
        <h1>Todo App</h1>
        <p>Stay productive and organized</p>
      </header>
      <TodoForm addTask={addTask} />
      <TodoList todos={todos} deleteTask={deleteTask} toggleTask={toggleTask} />
    </div>
  );
}

export default App;
