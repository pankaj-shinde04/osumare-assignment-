const express = require("express");
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const {
  validateTaskId,
  validateTaskPayload,
} = require("../middleware/validateTask");

const router = express.Router();

router.get("/", getTasks);
router.get("/:id", validateTaskId, getTaskById);
router.post("/", validateTaskPayload, createTask);
router.put("/:id", validateTaskId, validateTaskPayload, updateTask);
router.delete("/:id", validateTaskId, deleteTask);

module.exports = router;
