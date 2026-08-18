const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to database
const db = require("./db");

// Todo routes
const todoRoutes = require("./routes/todoRoutes");

app.use("/api/todos", todoRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "TickIt API is running"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});