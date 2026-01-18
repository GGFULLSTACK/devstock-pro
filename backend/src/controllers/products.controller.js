const db = require("../config/db");

module.exports = {
  async list(req, res) {
    const [rows] = await db.query(
      `SELECT id, sku, name, sale_price, stock, min_stock, is_active, created_at
       FROM products
       ORDER BY id DESC`
    );

    return res.json(rows);
  },

  async getById(req, res) {
    const { id } = req.params;

    const [rows] = await db.query(
      `SELECT id, sku, name, sale_price, stock, min_stock, is_active, created_at
       FROM products
       WHERE id = ?
       LIMIT 1`,
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    return res.json(rows[0]);
  },

  async create(req, res) {
    const { sku, name, sale_price, stock } = req.body;

    if (!sku || !name) {
      return res.status(400).json({ message: "sku e name são obrigatórios" });
    }

    const price = Number(sale_price ?? 0);
    const st = Number(stock ?? 0);

    const [result] = await db.query(
      `INSERT INTO products (sku, name, sale_price, stock)
       VALUES (?, ?, ?, ?)`,
      [sku, name, price, st]
    );

    return res.status(201).json({ id: result.insertId });
  },

  async update(req, res) {
    const { id } = req.params;
    const { sku, name, sale_price, stock } = req.body;

    const [exists] = await db.query(
      `SELECT id FROM products WHERE id = ? LIMIT 1`,
      [id]
    );

    if (!exists.length) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    const price = Number(sale_price ?? 0);
    const st = Number(stock ?? 0);

    await db.query(
      `UPDATE products
       SET sku = ?, name = ?, sale_price = ?, stock = ?
       WHERE id = ?`,
      [sku, name, price, st, id]
    );

    return res.json({ ok: true });
  },

  async remove(req, res) {
    const { id } = req.params;

    const [exists] = await db.query(
      `SELECT id FROM products WHERE id = ? LIMIT 1`,
      [id]
    );

    if (!exists.length) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    await db.query(`DELETE FROM products WHERE id = ?`, [id]);

    return res.json({ ok: true });
  },
};
