const express = require("express");
const cors = require("cors");
const taskRoutes = require("./src/routes/taskRoutes");
const {
  notFoundHandler,
  errorHandler,
} = require("./src/middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status(200).json({ message: "Tasks API is running" });
});

app.use("/tasks", taskRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
