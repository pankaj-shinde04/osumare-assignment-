function validateTaskId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid task ID" });
  }

  req.taskId = id;
  next();
}

function validateTaskPayload(req, res, next) {
  const { title, description, completed } = req.body || {};

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim()
  ) {
    return res
      .status(400)
      .json({ message: "Title and description are required" });
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    return res
      .status(400)
      .json({ message: "Completed must be a boolean value" });
  }

  req.taskData = {
    title: title.trim(),
    description: description.trim(),
    completed,
  };

  next();
}

module.exports = {
  validateTaskId,
  validateTaskPayload,
};
