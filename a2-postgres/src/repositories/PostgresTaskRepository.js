import pool from "../db/pool.js";

class PostgresTaskRepository {
  async create({ title }) {
    const { rows } = await pool.query(
      `INSERT INTO tasks (title) VALUES ($1) RETURNING id, title, done, created_at`,
      [title]
    );
    return rows[0];
  }

  async findAll() {
    const { rows } = await pool.query(
      `SELECT id, title, done, created_at FROM tasks ORDER BY id ASC`
    );
    return rows;
  }

  async findById(id) {
    const { rows } = await pool.query(
      `SELECT id, title, done, created_at FROM tasks WHERE id = $1`,
      [id]
    );
    return rows[0] || null;
  }

  async setDone(id, done) {
    const { rows } = await pool.query(
      `UPDATE tasks SET done = $2 WHERE id = $1 RETURNING id, title, done, created_at`,
      [id, done]
    );
    return rows[0] || null;
  }

  async delete(id) {
    const { rowCount } = await pool.query(`DELETE FROM tasks WHERE id = $1`, [id]);
    return rowCount > 0;
  }
}

export default PostgresTaskRepository;