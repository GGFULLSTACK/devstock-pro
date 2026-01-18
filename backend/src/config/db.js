const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "devstock",
  password: process.env.DB_PASS || "Devstock@123",
  database: process.env.DB_NAME || "devstock_pro",
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
