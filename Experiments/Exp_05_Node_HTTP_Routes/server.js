// Experiment 5: HTTP REST Routing (GET, POST, PUT, DELETE) using core Node.js http module
import http from "http";

const PORT = Number(process.env.PORT) || 3005;

let nextTaskId = 3;
const tasks = [
  { id: 1, topic: "Core HTTP Module", done: true },
  { id: 2, topic: "Manual JSON Route Parsing", done: false }
];

function respondJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) reject(new Error("Request body too large"));
    });
    req.on("end", () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON payload"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const path = parsedUrl.pathname;
  const method = req.method;

  try {
    if (method === "GET" && path === "/") {
      return respondJson(res, 200, {
        message: "Node.js HTTP REST Routes (without Express)",
        routes: ["GET /tasks", "GET /tasks/:id", "POST /tasks", "PUT /tasks/:id", "DELETE /tasks/:id"]
      });
    }

    if (method === "GET" && path === "/tasks") {
      const doneParam = parsedUrl.searchParams.get("done");
      let result = tasks;
      if (doneParam === "true" || doneParam === "false") {
        const flag = doneParam === "true";
        result = tasks.filter((t) => t.done === flag);
      }
      return respondJson(res, 200, { success: true, count: result.length, data: result });
    }

    if (method === "POST" && path === "/tasks") {
      const body = await parseJsonBody(req);
      if (typeof body.topic !== "string" || body.topic.trim() === "") {
        return respondJson(res, 400, { success: false, message: "Field 'topic' must be a non-empty string" });
      }
      const created = {
        id: nextTaskId++,
        topic: body.topic.trim(),
        done: Boolean(body.done)
      };
      tasks.push(created);
      return respondJson(res, 201, { success: true, data: created });
    }

    const match = path.match(/^\/tasks\/(\d+)$/);
    if (match) {
      const taskId = Number(match[1]);
      const idx = tasks.findIndex((t) => t.id === taskId);

      if (idx === -1) {
        return respondJson(res, 404, { success: false, message: "Task not found" });
      }

      if (method === "GET") {
        return respondJson(res, 200, { success: true, data: tasks[idx] });
      }

      if (method === "PUT") {
        const body = await parseJsonBody(req);
        if (body.topic !== undefined) {
          if (typeof body.topic !== "string" || body.topic.trim() === "") {
            return respondJson(res, 400, { success: false, message: "Field 'topic' must be a non-empty string" });
          }
          tasks[idx].topic = body.topic.trim();
        }
        if (body.done !== undefined) tasks[idx].done = Boolean(body.done);
        return respondJson(res, 200, { success: true, data: tasks[idx] });
      }

      if (method === "DELETE") {
        const [removed] = tasks.splice(idx, 1);
        return respondJson(res, 200, { success: true, message: "Task deleted", data: removed });
      }
    }

    return respondJson(res, 404, { success: false, message: "Route not found" });
  } catch (err) {
    return respondJson(res, 400, { success: false, message: err.message });
  }
});

server.listen(PORT, () => {
  console.log(`HTTP REST routes server running at http://localhost:${PORT}`);
});
