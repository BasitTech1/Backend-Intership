import express from "express";
import taskRoutes from "./routes/tasks.js";
import TaskService from "./service/taskService.js";
import { getRedis } from "./db/redisClient.js";
import PostgresTaskRepository from "./repositories/PostgresTaskRepository.js";

const repository = new PostgresTaskRepository();
const taskService = new TaskService(repository);

const app = express();
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/health/redis", async (req, res) => {
  try {
    const redis = await getRedis();
    const pong = await redis.ping();
    res.json({ redis: pong });
  } catch (err) {
    res.status(500).json({ redis: "unreachable", error: err.message });
  }
});

app.use("/tasks", taskRoutes(taskService));

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || "internal error" });
});

export default app;