import express from "express";

function taskRoutes(taskService) {
  const router = express.Router();

  router.post("/", async (req, res, next) => {
    try {
      const task = await taskService.createTask(req.body.title);
      res.status(201).json(task);
    } catch (err) {
      next(err);
    }
  });

  router.get("/", async (req, res, next) => {
    try {
      res.json(await taskService.listTasks());
    } catch (err) {
      next(err);
    }
  });

  router.get("/:id", async (req, res, next) => {
    try {
      res.json(await taskService.getTask(req.params.id));
    } catch (err) {
      next(err);
    }
  });

  router.patch("/:id/complete", async (req, res, next) => {
    try {
      res.json(await taskService.completeTask(req.params.id));
    } catch (err) {
      next(err);
    }
  });

  router.delete("/:id", async (req, res, next) => {
    try {
      await taskService.deleteTask(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  });

  return router;
}

export default taskRoutes;