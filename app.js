const express = require("express");
const pool = require("./db");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Notice Board API is running");
});

// Read all
app.get("/notices", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM notices ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Database error" });
  }
});

// Read one
app.get("/notices/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM notices WHERE id = $1",
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Notice not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Database error" });
  }
});

// Create
app.post("/notices", async (req, res) => {
  try {
    const { title, category } = req.body;
    if (!title || !category) {
      return res
        .status(400)
        .json({ message: "Title and category are required" });
    }
    const result = await pool.query(
      "INSERT INTO notices (title, category) VALUES ($1, $2) RETURNING id",
      [title, category]
    );
    res.status(201).json({ id: result.rows[0].id, title, category });
  } catch (err) {
    res.status(500).json({ message: "Database error" });
  }
});

// Update
app.put("/notices/:id", async (req, res) => {
  try {
    const { title, category } = req.body;
    if (!title || !category) {
      return res
        .status(400)
        .json({ message: "Title and category are required" });
    }
    const result = await pool.query(
      "UPDATE notices SET title = $1, category = $2 WHERE id = $3",
      [title, category, req.params.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Notice not found" });
    }
    res.json({ message: "Notice updated" });
  } catch (err) {
    res.status(500).json({ message: "Database error" });
  }
});

// Delete
app.delete("/notices/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM notices WHERE id = $1",
      [req.params.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Notice not found" });
    }
    res.json({ message: "Notice deleted" });
  } catch (err) {
    res.status(500).json({ message: "Database error" });
  }
});

// Must be last
app.use((req, res) => {
  res.status(404).send("Route not found");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});