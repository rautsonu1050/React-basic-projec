
import { useState, useEffect } from "react"
import TodoForm from "./Component/TodoForm";
import TodoList from "./Component/TodoList";
import "./App.css";


const App = () => {
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem("todos");
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  // Save tasks
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Save theme
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Add task
  const addTodo = (task) => {
    const newTodo = {
      id: Date.now(),
      text: task.text,
      priority: task.priority,
      dueDate: task.dueDate,
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
  };

  // Delete task
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Complete task
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Edit task
  const editTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  };

  // Search and filter
  const filteredTodos = todos.filter((todo) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "active" && !todo.completed) ||
      (filter === "completed" && todo.completed);

    const matchesSearch = todo.text
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const completed = todos.filter((todo) => todo.completed).length;
  const remaining = todos.length - completed;

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="container">

        <header className="dashboard-header">
          <div>
            <h1>My Todo Dashboard</h1>
            <p>Manage your tasks and stay productive.</p>
          </div>

          <button
            className="theme-btn"
            onClick={() => setDarkMode((prev) => !prev)}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </header>

        {/* Statistics */}
        <div className="stats">
          <div className="stat-card">
            <h3>{todos.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h3>{remaining}</h3>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <h3>{completed}</h3>
            <p>Completed</p>
          </div>
        </div>

        {/* Add Task */}
        <TodoForm addTodo={addTodo} />

        {/* Search */}
        <input
          className="search-input"
          type="text"
          placeholder="Search your tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Filters */}
        <div className="filters">
          {["all", "active", "completed"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        {/* Task List */}
        <TodoList
          todos={filteredTodos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
        />

        <footer className="footer">
          <span>{remaining} tasks remaining</span>
          <span>{completed} tasks completed</span>
        </footer>

      </div>
    </div>
  );
};

export default App;
