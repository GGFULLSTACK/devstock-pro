require("dotenv").config();
const express = require("express");
const cors = require("cors");

const routes = require("./routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, name: "DevStock PRO API" });
});

app.use("/api", routes);

module.exports = app;
