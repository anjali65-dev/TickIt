import { useState } from "react";

function TodoItem({
  todo,
  onTodoUpdated,
  onTodoDeleted,
  showMessage,
  clearMessage
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  // Mark completed / uncompleted
  const handleComplete = () => {
    fetch(`${import.meta.env.VITE_API_URL}/api/todos/${todo.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        completed: !todo.completed
      })
    })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to update todo");
      }
    return response.json();
    })
    .then((result) => {
    if (result.success) {
      onTodoUpdated(result.data);

      if (result.data.completed === 1) {
        showMessage("Todo marked as completed!");
      } else {
        showMessage("Todo marked as incomplete!");
      }
    } else {
      throw new Error(result.message || "Failed to update todo");
    }
  })
  .catch((error) => {
    console.error("Error updating todo:", error);
    showMessage("Unable to update todo. Please try again.");
  });
};

  // Save edited title
  const handleSave = () => {
    if (editTitle.trim() === "") {
      return;
    }

    fetch(`${import.meta.env.VITE_API_URL}/api/todos/${todo.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: editTitle.trim()
      })
    })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to edit todo");
      }
    return response.json();
    })
    .then((result) => {
      if (result.success) {
        onTodoUpdated(result.data);
        setIsEditing(false);
        showMessage("Todo title updated successfully!");
      } else {
        throw new Error(result.message || "Failed to edit todo");
      }
    })
    .catch((error) => {
      console.error("Error editing todo:", error);
      showMessage("Unable to update todo title. Please try again.");
    });
  };

  // Cancel editing
  const handleCancel = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
    clearMessage();
  };

  // Delete todo
  const handleDelete = () => {
    fetch(`${import.meta.env.VITE_API_URL}/api/todos/${todo.id}`, {
      method: "DELETE"
    })
      .then((response) => {
  if (!response.ok) {
    throw new Error("Failed to delete todo");
  }

  return response.json();
  })
  .then((result) => {
    if (result.success) {
      onTodoDeleted(todo.id);
      showMessage("Todo deleted successfully!");
    } else {
      throw new Error(result.message || "Failed to delete todo");
    }
  })
  .catch((error) => {
    console.error("Error deleting todo:", error);
    showMessage("Unable to delete todo. Please try again.");
  });
};

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <div className="todo-content">
        <input type="checkbox" checked={todo.completed === 1} onChange={handleComplete} />

        {isEditing ? (
          <input type="text" value={editTitle} onChange={(event) => setEditTitle(event.target.value)} />
          ) : (
          <span>{todo.title}</span>
        )}
      </div>

      <div>
        {isEditing ? (
          <>
            <button onClick={handleSave} className="edit-button"> Save </button>
            <button onClick={handleCancel} className="edit-button"> Cancel </button>
          </>
          ) : (
          <button onClick={() => setIsEditing(true)} className="edit-button"> Edit </button>
        )}
        <button className="delete-button" onClick={handleDelete}> Delete </button>
      </div>
    </div>
  );
}

export default TodoItem;