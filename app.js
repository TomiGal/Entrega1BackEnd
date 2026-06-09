const express = require("express");
const productsRouter = require("./src/routes/products.router");
const cartsRouter = require("./src/routes/carts.router");

const app = express();
const PORT = 8080;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

// Ruta raíz informativa
app.get("/", (req, res) => {
  res.json({
    message: "E-Commerce API",
    endpoints: {
      products: {
        "GET /api/products": "Listar todos los productos",
        "GET /api/products/:pid": "Obtener producto por id",
        "POST /api/products": "Crear producto",
        "PUT /api/products/:pid": "Actualizar producto",
        "DELETE /api/products/:pid": "Eliminar producto",
      },
      carts: {
        "POST /api/carts": "Crear carrito",
        "GET /api/carts/:cid": "Ver productos del carrito",
        "POST /api/carts/:cid/product/:pid": "Agregar producto al carrito",
      },
    },
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Ruta no encontrada" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
