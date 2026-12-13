const tasks = require("../data/tasks");

let nextId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;

async function getTasks(req, res, next) {
  try {
    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
}

async function getTaskById(req, res, next) {
  try {
    const task = tasks.find((item) => item.id === req.taskId);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
}

async function createTask(req, res, next) {
  try {
    const { title, description, completed } = req.taskData;

    const newTask = {
      id: nextId++,
      title,
      description,
      completed: Boolean(completed),
      createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
  } catch (err) {
    next(err);
  }
}

async function updateTask(req, res, next) {
  try {
    const task = tasks.find((item) => item.id === req.taskId);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const { title, description, completed } = req.taskData;

    task.title = title;
    task.description = description;
    if (completed !== undefined) {
      task.completed = completed;
    }

    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
}

async function deleteTask(req, res, next) {
  try {
    const index = tasks.findIndex((item) => item.id === req.taskId);

    if (index === -1) {
      return res.status(404).json({ message: "Task not found" });
    }

    const [deletedTask] = tasks.splice(index, 1);
    res.status(200).json({ message: "Task deleted", task: deletedTask });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
