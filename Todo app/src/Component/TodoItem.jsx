import "./App.css";
import { useState } from "react";
const TodoItem = ({ todo, deleteTodo, toggleTodo, editTodo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (!editText.trim()) return;

    editTodo(todo.id, editText.trim());
    setIsEditing(false);
  };

  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      <div className="task-content">
        {isEditing ? (
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleEdit();
              if (e.key === "Escape") setIsEditing(false);
            }}
            autoFocus
          />
        ) : (
          <span className={todo.completed ? "completed" : ""}>
            {todo.text}
          </span>
        )}

        <div className="task-details">
          <span className={`priority ${todo.priority?.toLowerCase()}`}>
            {todo.priority || "Medium"}
          </span>

          {todo.dueDate && (
            <span className="due-date">
              Due: {todo.dueDate}
            </span>
          )}
        </div>
      </div>

      {isEditing ? (
        <button className="save-btn" onClick={handleEdit}>
          Save
        </button>
      ) : (
        <button className="edit-btn" onClick={() => setIsEditing(true)}>
          Edit
        </button>
      )}

      <button
        className="delete-btn"
        onClick={() => deleteTodo(todo.id)}
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
