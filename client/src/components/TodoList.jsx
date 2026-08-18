import TodoItem from "./TodoItem";

function TodoList({ todos, onTodoUpdated, onTodoDeleted, showMessage, clearMessage }) {
  if (todos.length === 0) {
    return <p className="empty-message">No todos available.</p>;
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onTodoUpdated={onTodoUpdated}
          onTodoDeleted={onTodoDeleted}
          showMessage={showMessage}
          clearMessage={clearMessage}
        />
      ))}
    </div>
  );
}

export default TodoList;