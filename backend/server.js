const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const PORT = 3000;

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ MySQL Connection
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",       // 👉 change to your MySQL username
  password: "Nandu@5302", // 👉 change to your MySQL password
  database: "todo", // 👉 change to your database name
});

connection.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err);
    return;
  }
  console.log("✅ Connected to MySQL database");
});

// ✅ Get all todos
app.get("/", (req, res) => {
  const query = "SELECT * FROM itemsToDo";
  connection.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching todos:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

// ✅ Add a todo
app.post("/addToDoList", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  const query = "INSERT INTO itemsToDo (itemDescription) VALUES (?)";
  connection.query(query, [text], (err, result) => {
    if (err) {
      console.error("Error adding todo:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "Todo added successfully", id: result.insertId });
  });
});

// ✅ Update a todo
app.put("/edit-item", (req, res) => {
  const { ID, itemDescription } = req.body;

  if (!ID || !itemDescription) {
    return res.status(400).json({ error: "ID and itemDescription are required" });
  }

  const query = "UPDATE itemsToDo SET itemDescription = ? WHERE ID = ?";
  connection.query(query, [itemDescription, ID], (err, result) => {
    if (err) {
      console.error("Error updating todo:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "Todo updated successfully", result });
  });
});

// ✅ Delete a todo
app.delete("/delete-item", (req, res) => {
  const { ID } = req.body;

  if (!ID) {
    return res.status(400).json({ error: "ID is required" });
  }

  const query = "DELETE FROM itemsToDo WHERE ID = ?";
  connection.query(query, [ID], (err, result) => {
    if (err) {
      console.error("Error deleting todo:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "Todo deleted successfully", result });
  });
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
