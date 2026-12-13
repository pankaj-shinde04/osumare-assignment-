const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../../server");
const tasks = require("../data/tasks");

let server;
let baseUrl;
let createdTaskId;

describe("Tasks API CRUD operations", () => {
  before(
    () =>
      new Promise((resolve) => {
        server = app.listen(0, "127.0.0.1", () => {
          const { port } = server.address();
          baseUrl = `http://127.0.0.1:${port}/tasks`;
          resolve();
        });
      })
  );

  after(
    () =>
      new Promise((resolve) => {
        server.close(resolve);
      })
  );

  it("POST /tasks creates a new task in the tasks array", async () => {
    const initialLength = tasks.length;

    const res = await fetch(baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Write API tests",
        description: "Test all CRUD operations on the in-memory array",
      }),
    });

    const data = await res.json();
    createdTaskId = data.id;

    assert.equal(res.status, 201);
    assert.equal(data.title, "Write API tests");
    assert.equal(data.completed, false);
    assert.equal(tasks.length, initialLength + 1);
  });

  it("GET /tasks returns all tasks including the newly created task", async () => {
    const res = await fetch(baseUrl);
    const data = await res.json();

    assert.equal(res.status, 200);
    assert.equal(Array.isArray(data), true);
    assert.equal(data.some((t) => t.id === createdTaskId), true);
  });

  it("GET /tasks/:id returns the created task by ID", async () => {
    const res = await fetch(`${baseUrl}/${createdTaskId}`);
    const data = await res.json();

    assert.equal(res.status, 200);
    assert.equal(data.id, createdTaskId);
    assert.equal(data.title, "Write API tests");
  });

  it("PUT /tasks/:id updates the task in the tasks array", async () => {
    const res = await fetch(`${baseUrl}/${createdTaskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Write API tests (updated)",
        description: "All CRUD routes verified",
        completed: true,
      }),
    });

    const data = await res.json();

    assert.equal(res.status, 200);
    assert.equal(data.title, "Write API tests (updated)");
    assert.equal(data.completed, true);
  });

  it("DELETE /tasks/:id removes the task from the tasks array", async () => {
    const res = await fetch(`${baseUrl}/${createdTaskId}`, {
      method: "DELETE",
    });

    const data = await res.json();

    assert.equal(res.status, 200);
    assert.equal(data.task.id, createdTaskId);

    const checkRes = await fetch(`${baseUrl}/${createdTaskId}`);
    assert.equal(checkRes.status, 404);
  });

  it("returns 400 for missing required fields or invalid ID", async () => {
    const badPost = await fetch(baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "" }),
    });
    assert.equal(badPost.status, 400);

    const badId = await fetch(`${baseUrl}/abc`);
    assert.equal(badId.status, 400);
  });
});
