const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");

const productsController = require("../controllers/products.controller");

// ✅ Todas rotas de produto exigem token
router.use(authMiddleware);

// LISTAR
router.get("/", productsController.list);

// BUSCAR POR ID
router.get("/:id", productsController.getById);

// CRIAR
router.post("/", productsController.create);

// EDITAR
router.put("/:id", productsController.update);

// DELETAR
router.delete("/:id", productsController.remove);

module.exports = router;
