
const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
} = require("../controllers/todoController");

// All routes below require JWT authentication
router.use(protect);

// Create a task
router.post("/", createTodo);

// Get all tasks belonging to the logged-in user
router.get("/", getTodos);

// Update a task
router.put("/:id", updateTodo);

// Delete a task
router.delete("/:id", deleteTodo);

module.exports = router;
