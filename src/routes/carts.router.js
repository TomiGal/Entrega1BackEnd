const { Router } = require("express");
const CartManager = require("../managers/CartManager");
const ProductManager = require("../managers/ProductManager");
const path = require("path");

const router = Router();
const cartManager = new CartManager(path.join(__dirname, "../data/carts.json"));
const productManager = new ProductManager(path.join(__dirname, "../data/products.json"));

// POST /api/carts/ — crear carrito
router.post("/", async (req, res) => {
  try {
    const newCart = await cartManager.createCart();
    res.status(201).json({ status: "success", payload: newCart });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// GET /api/carts/:cid — obtener productos del carrito
router.get("/:cid", async (req, res) => {
  try {
    const id = parseInt(req.params.cid);
    if (isNaN(id)) return res.status(400).json({ status: "error", message: "El id debe ser un número" });

    const cart = await cartManager.getCartById(id);
    res.json({ status: "success", payload: cart.products });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

// POST /api/carts/:cid/product/:pid — agregar producto al carrito
router.post("/:cid/product/:pid", async (req, res) => {
  try {
    const cartId = parseInt(req.params.cid);
    const productId = parseInt(req.params.pid);

    if (isNaN(cartId) || isNaN(productId)) {
      return res.status(400).json({ status: "error", message: "Los ids deben ser números" });
    }

    // Verificar que el producto exista antes de agregarlo
    await productManager.getProductById(productId);

    const updatedCart = await cartManager.addProductToCart(cartId, productId);
    res.json({ status: "success", payload: updatedCart });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

module.exports = router;
