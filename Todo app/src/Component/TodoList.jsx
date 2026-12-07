
import TodoItem from "./TodoItem";
import "./App.css";

const TodoList = ({ todos, deleteTodo, toggleTodo, editTodo }) => {
  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="empty-message">No tasks found. Add a new task!</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleTodo={toggleTodo}
            editTodo={editTodo}
          />
        ))
      )}
    </div>
  );
};

export default TodoList;
