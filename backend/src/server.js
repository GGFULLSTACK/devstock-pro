const app = require("./app");

const PORT = process.env.PORT || 3333;

app.listen(PORT, () => {
  console.log(`🚀 DevStock PRO API rodando em http://localhost:${PORT}`);
});
