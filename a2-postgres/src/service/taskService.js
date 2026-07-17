class TaskService {
  constructor(repository) {
    this.repository = repository;
  }

  async createTask(title) {
    if (!title || !title.trim()) {
      const err = new Error("title is required");
      err.status = 400;
      throw err;
    }
    return this.repository.create({ title: title.trim() });
  }

  async listTasks() {
    return this.repository.findAll();
  }

  async getTask(id) {
    const task = await this.repository.findById(id);
    if (!task) {
      const err = new Error("task not found");
      err.status = 404;
      throw err;
    }
    return task;
  }

  async completeTask(id) {
    const task = await this.repository.setDone(id, true);
    if (!task) {
      const err = new Error("task not found");
      err.status = 404;
      throw err;
    }
    return task;
  }

  async deleteTask(id) {
    const deleted = await this.repository.delete(id);
    if (!deleted) {
      const err = new Error("task not found");
      err.status = 404;
      throw err;
    }
  }
}

export default TaskService;