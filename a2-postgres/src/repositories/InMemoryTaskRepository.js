class InMemoryTaskRepository {
  constructor() {
    this._rows = [];
    this._nextId = 1;
  }

  async create({ title }) {
    const row = { id: this._nextId++, title, done: false, created_at: new Date().toISOString() };
    this._rows.push(row);
    return row;
  }

  async findAll() {
    return [...this._rows];
  }

  async findById(id) {
    return this._rows.find((r) => r.id === Number(id)) || null;
  }

  async setDone(id, done) {
    const row = await this.findById(id);
    if (!row) return null;
    row.done = done;
    return row;
  }

  async delete(id) {
    const before = this._rows.length;
    this._rows = this._rows.filter((r) => r.id !== Number(id));
    return this._rows.length < before;
  }
}

export default InMemoryTaskRepository;