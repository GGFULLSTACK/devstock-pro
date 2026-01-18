const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const db = require("../config/db");

module.exports = {
  async login(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email e senha são obrigatórios" });
    }

    const [rows] = await db.query(
      "SELECT id, email, password_hash, role, is_active FROM users WHERE email = ? LIMIT 1",
      [email]
    );

    if (!rows.length) {
      return res.status(401).json({ message: "Credenciais inválidas" });
    }

    const user = rows[0];

    if (!user.is_active) {
      return res.status(403).json({ message: "Usuário desativado" });
    }

    // primeira vez: password_hash está "TO_BE_SET"
    if (user.password_hash === "TO_BE_SET") {
      const hash = await bcrypt.hash(password, 10);
      await db.query("UPDATE users SET password_hash = ? WHERE id = ?", [
        hash,
        user.id,
      ]);
      user.password_hash = hash;
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ message: "Credenciais inválidas" });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      token,
      user: { id: user.id, email: user.email, role: user.role },
    });
  },
};
