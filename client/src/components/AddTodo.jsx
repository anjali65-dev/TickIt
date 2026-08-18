import { useState } from "react";

function AddTodo({ onTodoAdded, showMessage }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (title.trim() === "") {
      return;
    }

    fetch(`${import.meta.env.VITE_API_URL}/api/todos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: title.trim()
      })
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to create todo");
        }

        return response.json();
      })
      .then((result) => {
        if (result.success) {
          onTodoAdded(result.data);
          setTitle("");
        } else {
          throw new Error(result.message || "Failed to create todo");
        }
      })
      .catch((error) => {
        console.error("Error creating todo:", error);
        showMessage("Unable to add todo. Please try again.");
      });
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What do you need to do?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <button type="submit">Add Todo</button>
    </form>
  );
}

export default AddTodo;