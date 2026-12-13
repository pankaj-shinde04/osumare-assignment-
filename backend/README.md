# Tasks RESTful API (Task 2)

A RESTful API built with **Node.js** and **Express.js** to manage a collection of tasks stored in memory, supporting full CRUD operations, input validation, centralized error handling, and automated tests.

## Tech Stack

- Node.js
- Express (`^5.3.0`)
- CORS (`^2.8.6`)
- Nodemon (`^3.1.14`, dev)
- Node built-in test runner (`node:test` + `node:assert/strict`)

## Project Structure

```text
backend/
├── server.js
├── package.json
└── src/
    ├── controllers/
    │   └── taskController.js
    ├── data/
    │   └── tasks.js
    ├── middleware/
    │   ├── errorHandler.js
    │   └── validateTask.js
    ├── routes/
    │   └── taskRoutes.js
    └── tests/
        └── tasks.test.js
```

## Setup & Running Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
   Or with auto-reload during development:
   ```bash
   npm run dev
   ```
   The API runs on `http://localhost:5000` by default (or `process.env.PORT`).
3. Run the automated test suite:
   ```bash
   npm test
   ```

---

## API Documentation

**Base URL:** `http://localhost:5000`

### Task Object Schema

| Field | Type | Description |
| --- | --- | --- |
| `id` | `number` | Unique auto-incrementing integer ID |
| `title` | `string` | Required non-empty task title |
| `description` | `string` | Required non-empty task description |
| `completed` | `boolean` | Task completion status (defaults to `false`) |
| `createdAt` | `string` | ISO 8601 creation timestamp |

---

### 1. Health Check — `GET /`

**Sample Response (`200 OK`):**
```json
{
  "message": "Tasks API is running"
}
```

### 2. Get All Tasks — `GET /tasks`

Retrieves all tasks currently stored in memory.

**cURL:**
```bash
curl http://localhost:5000/tasks
```

**Sample Response (`200 OK`):**
```json
[
  {
    "id": 1,
    "title": "Setup Express server",
    "description": "Initialize Node.js project and configure Express middleware",
    "completed": true,
    "createdAt": "2026-12-13T10:00:00.000Z"
  },
  {
    "id": 2,
    "title": "Build task routes",
    "description": "Implement CRUD endpoints for managing tasks in memory",
    "completed": false,
    "createdAt": "2026-12-13T10:15:00.000Z"
  }
]
```

### 3. Get Task by ID — `GET /tasks/:id`

Retrieves a single task matching `:id`.

**cURL:**
```bash
curl http://localhost:5000/tasks/1
```

**Sample Response (`200 OK`):**
```json
{
  "id": 1,
  "title": "Setup Express server",
  "description": "Initialize Node.js project and configure Express middleware",
  "completed": true,
  "createdAt": "2026-12-13T10:00:00.000Z"
}
```

**Error Responses:**
- `400 Bad Request` — `{"message": "Invalid task ID"}` (when `:id` is not a positive integer)
- `404 Not Found` — `{"message": "Task not found"}` (when no task matches `:id`)

### 4. Create a Task — `POST /tasks`

Creates a new task and appends it to the in-memory array.

**Headers:** `Content-Type: application/json`

**Request Body:**
```json
{
  "title": "Learn Express",
  "description": "Practice CRUD operations with Postman",
  "completed": false
}
```

**cURL:**
```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Learn Express\",\"description\":\"Practice CRUD operations with Postman\",\"completed\":false}"
```

**Sample Response (`201 Created`):**
```json
{
  "id": 3,
  "title": "Learn Express",
  "description": "Practice CRUD operations with Postman",
  "completed": false,
  "createdAt": "2026-12-13T10:30:20.267Z"
}
```

**Error Responses:**
- `400 Bad Request` — `{"message": "Title and description are required"}`
- `400 Bad Request` — `{"message": "Completed must be a boolean value"}`
- `400 Bad Request` — `{"message": "Invalid JSON payload"}`

### 5. Update a Task — `PUT /tasks/:id`

Updates an existing task's `title`, `description`, and optional `completed` flag.

**Headers:** `Content-Type: application/json`

**Request Body:**
```json
{
  "title": "Learn Express Updated",
  "description": "Updated task details",
  "completed": true
}
```

**cURL:**
```bash
curl -X PUT http://localhost:5000/tasks/3 \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Learn Express Updated\",\"description\":\"Updated task details\",\"completed\":true}"
```

**Sample Response (`200 OK`):**
```json
{
  "id": 3,
  "title": "Learn Express Updated",
  "description": "Updated task details",
  "completed": true,
  "createdAt": "2026-12-13T10:30:20.267Z"
}
```

**Error Responses:**
- `400 Bad Request` — Invalid ID or invalid request body
- `404 Not Found` — `{"message": "Task not found"}`

### 6. Delete a Task — `DELETE /tasks/:id`

Deletes a task by `:id` from memory.

**cURL:**
```bash
curl -X DELETE http://localhost:5000/tasks/3
```

**Sample Response (`200 OK`):**
```json
{
  "message": "Task deleted",
  "task": {
    "id": 3,
    "title": "Learn Express Updated",
    "description": "Updated task details",
    "completed": true,
    "createdAt": "2026-12-13T10:30:20.267Z"
  }
}
```

---

## Approach & Algorithm Choices

### 1. Layered Architecture (Routes → Middleware → Controllers → Data)
- **Routes (`src/routes/taskRoutes.js`)** only map HTTP methods/paths to validation middleware and controller functions.
- **Validation Middleware (`src/middleware/validateTask.js`)** intercepts invalid IDs (`validateTaskId`) and invalid request payloads (`validateTaskPayload`) before controller execution, returning `400 Bad Request` early and eliminating duplicate validation checks.
- **Controllers (`src/controllers/taskController.js`)** use `async` handlers wrapped in `try/catch` blocks that forward unexpected errors to Express via `next(err)`.
- **Error Handling (`src/middleware/errorHandler.js`)** catches unmatched routes (`404`) and malformed JSON or unexpected runtime errors (`400`/`500`) in one centralized place.

### 2. Data Structure & Complexity Choices
- **In-Memory Array (`src/data/tasks.js`):** Tasks are stored in an array, keeping ordering deterministic (insertion order) and supporting direct serialization in `GET /tasks` (`O(1)` return, `O(n)` JSON serialization).
- **Monotonic ID Generation (`nextId`):** Initialized from `Math.max(...tasks.map(t => t.id)) + 1` rather than `tasks.length + 1`. Using `tasks.length + 1` would cause duplicate IDs after a `DELETE` followed by a `POST`; incrementing `nextId` guarantees unique IDs in `O(1)` time per creation.
- **Lookup, Update & Deletion:**
  - `createTask` appends via `Array.push()` in `O(1)` time.
  - `getTaskById` and `updateTask` locate records using `Array.find()` in `O(n)` time, which is straightforward, memory-efficient, and fast for an in-memory task collection without maintaining a separate index structure.
  - `deleteTask` locates the index with `Array.findIndex()` and removes the element in-place via `Array.splice(index, 1)` in `O(n)` time.
- **Zero-Dependency Testing:** Tests in `src/tests/tasks.test.js` use Node's built-in `node:test`, `node:assert/strict`, and native `fetch` against an ephemeral port (`app.listen(0)`), avoiding external test framework overhead.
