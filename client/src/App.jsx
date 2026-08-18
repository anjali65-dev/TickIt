import { useEffect, useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import "./App.css";

function App() 
{
  const [todos, setTodos] = useState([]);
  const [message,setMessage] = useState();

  // fetch url from env file
  useEffect(() => {
  fetch(`${import.meta.env.VITE_API_URL}/api/todos`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch todos");
      }

      return response.json();
    })
    .then((result) => {
      if (result.success) {
        setTodos(result.data);
      } else {
        throw new Error(result.message || "Failed to fetch todos");
      }
    })
    .catch((error) => {
      console.error("Error fetching todos:", error);
      setMessage("Unable to load todos. Please try again.");
    });
}, []);

  const addTodo = (newTodo) => {
    setTodos((previousTodos) => [newTodo, ...previousTodos]);
    setMessage("Todo added successfully");
  };

  const updateTodo = (updatedTodo) => {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === updatedTodo.id ? updatedTodo : todo
      )
    );
  };
  const deleteTodo = (deletedTodoId) => {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== deletedTodoId)
    );
    setMessage("Todo deleted successfully");
  };

  // UI message confirmation
  const showMessage = (message) => {
    setMessage(message);
  };

  const clearMessage = () => {
    setMessage("");
  };

  return (
    <div className="app">
      <div className="todo-container">
        <h1>TickIt</h1>
        <p className="subtitle">Keep track of what you need to do.</p>

        <AddTodo onTodoAdded={addTodo} showMessage={showMessage} />
        {message && <p className="success-message">{message}</p>}

        <TodoList
          todos={todos}
          onTodoUpdated={updateTodo}
          onTodoDeleted={deleteTodo}
          showMessage ={showMessage}
          clearMessage={clearMessage}
        />
      </div>
    </div>
  );
}



export default App;