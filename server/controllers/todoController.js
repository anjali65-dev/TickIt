// function gets all records from the todos table in tickit.db.

const db = require("../db");

//Get - get all todos: /api/todos
const getTodos = (req, res) => {
  try {
    const todos = db
      .prepare("SELECT * FROM todos ORDER BY id DESC")
      .all();

    res.json({
      success: true,
      count:todos.length,
      data: todos
    });
  } catch (error) {
    console.error("Error fetching todos:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch todos"
    });
  }
};

// GET /api/todos/:id
const getTodoById = (req, res) => {
  try {
    const { id } = req.params;

    const todo = db
      .prepare("SELECT * FROM todos WHERE id = ?")
      .get(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found"
      });
    }

    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    console.error("Error fetching todo:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch todo"
    });
  }
};

// POST-create todos: /api/todos
const createTodo = (req, res) => {
  try {
    const { title } = req.body;

    // Validate title
    if (!title || title.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Title is required"
      });
    }

    // Insert todo into database
    const stmt = db.prepare(`
      INSERT INTO todos (title)
      VALUES (?)
    `);

    const result = stmt.run(title.trim());

    // Get the newly created todo
    const newTodo = db
      .prepare("SELECT * FROM todos WHERE id = ?")
      .get(result.lastInsertRowid);

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: newTodo
    });

  } catch (error) {
    console.error("Error creating todo:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create todo"
    });
  }
};

// PUT - update todo: /api/todos/:id
const updateTodo = (req, res) => {
  try {
    const { id } = req.params;
    const { title,completed } = req.body;

    // Check if completed was provided
    if (title === undefined && completed === undefined) {
      return res.status(400).json({
        success: false,
        message: "Provide title, completed, or both"
      });
    }

    // Check if todo exists
    const todo = db
      .prepare("SELECT * FROM todos WHERE id = ?")
      .get(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found"
      });
    }

    // build update dynamically
    const fields = [];
    const values = [];

    if (title !== undefined) {
      if (typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "Title cannot be empty"
        });
      }
      fields.push("title = ?");
      values.push(title.trim());
    }

    if (completed !== undefined) {
      fields.push("completed = ?");
      values.push(completed ? 1 : 0);
    }
    values.push(id);
    
    const sql = `
      UPDATE todos
      SET ${fields.join(", ")}
      WHERE id = ?
    `;

    db.prepare(sql).run(...values);

    // Get updated todo
    const updatedTodo = db
      .prepare("SELECT * FROM todos WHERE id = ?")
      .get(id);

    res.json({
      success: true,
      message: "Todo updated successfully",
      data: updatedTodo
    });

  } catch (error) {
    console.error("Error updating todo:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update todo"
    });
  }
};

// DELETE - delete todos /api/todos/:id
const deleteTodo = (req, res) => {
  try {
    const { id } = req.params;

    // Check if todo exists
    const todo = db
      .prepare("SELECT * FROM todos WHERE id = ?")
      .get(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found"
      });
    }

    // Delete todo
    db.prepare("DELETE FROM todos WHERE id = ?").run(id);

    res.json({
      success: true,
      data:todo,
      message: "Todo deleted successfully"
    });

  } catch (error) {
    console.error("Error deleting todo:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete todo"
    });
  }
};

module.exports = {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};