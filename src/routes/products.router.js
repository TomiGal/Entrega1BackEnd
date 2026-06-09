const { Router } = require("express");
const ProductManager = require("../managers/ProductManager");
const path = require("path");

const router = Router();
const manager = new ProductManager(path.join(__dirname, "../data/products.json"));

// GET /api/products/ — listar todos los productos
router.get("/", async (req, res) => {
  try {
    const products = await manager.getProducts();
    res.json({ status: "success", payload: products });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// GET /api/products/:pid — obtener producto por id
router.get("/:pid", async (req, res) => {
  try {
    const id = parseInt(req.params.pid);
    if (isNaN(id)) return res.status(400).json({ status: "error", message: "El id debe ser un número" });

    const product = await manager.getProductById(id);
    res.json({ status: "success", payload: product });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

// POST /api/products/ — crear producto
router.post("/", async (req, res) => {
  try {
    const newProduct = await manager.addProduct(req.body);
    res.status(201).json({ status: "success", payload: newProduct });
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
});

// PUT /api/products/:pid — actualizar producto
router.put("/:pid", async (req, res) => {
  try {
    const id = parseInt(req.params.pid);
    if (isNaN(id)) return res.status(400).json({ status: "error", message: "El id debe ser un número" });

    const updated = await manager.updateProduct(id, req.body);
    res.json({ status: "success", payload: updated });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

// DELETE /api/products/:pid — eliminar producto
router.delete("/:pid", async (req, res) => {
  try {
    const id = parseInt(req.params.pid);
    if (isNaN(id)) return res.status(400).json({ status: "error", message: "El id debe ser un número" });

    const deleted = await manager.deleteProduct(id);
    res.json({ status: "success", payload: deleted });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

module.exports = router;
