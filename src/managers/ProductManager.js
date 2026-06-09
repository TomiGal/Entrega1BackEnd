const fs = require("fs").promises;
const path = require("path");

class ProductManager {
  constructor(filePath) {
    this.path = filePath;
  }

  async #readFile() {
    try {
      const data = await fs.readFile(this.path, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      // Si el archivo no existe, devolvemos array vacío
      if (error.code === "ENOENT") return [];
      throw error;
    }
  }

  async #writeFile(data) {
    await fs.writeFile(this.path, JSON.stringify(data, null, 2), "utf-8");
  }

  async #generateId(products) {
    if (products.length === 0) return 1;
    return Math.max(...products.map((p) => p.id)) + 1;
  }

  async getProducts() {
    return await this.#readFile();
  }

  async getProductById(id) {
    const products = await this.#readFile();
    const product = products.find((p) => p.id === id);
    if (!product) throw new Error(`Producto con id ${id} no encontrado`);
    return product;
  }

  async addProduct({ title, description, code, price, status = true, stock, category, thumbnails = [] }) {
    // Validación de campos obligatorios
    if (!title || !description || !code || price === undefined || stock === undefined || !category) {
      throw new Error("Todos los campos son obligatorios: title, description, code, price, stock, category");
    }

    const products = await this.#readFile();

    // Verificar código duplicado
    const codeExists = products.some((p) => p.code === code);
    if (codeExists) throw new Error(`Ya existe un producto con el código "${code}"`);

    const newProduct = {
      id: await this.#generateId(products),
      title,
      description,
      code,
      price,
      status,
      stock,
      category,
      thumbnails,
    };

    products.push(newProduct);
    await this.#writeFile(products);
    return newProduct;
  }

  async updateProduct(id, fieldsToUpdate) {
    const products = await this.#readFile();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) throw new Error(`Producto con id ${id} no encontrado`);

    // No permitir actualizar el id
    delete fieldsToUpdate.id;

    products[index] = { ...products[index], ...fieldsToUpdate };
    await this.#writeFile(products);
    return products[index];
  }

  async deleteProduct(id) {
    const products = await this.#readFile();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) throw new Error(`Producto con id ${id} no encontrado`);

    const [deleted] = products.splice(index, 1);
    await this.#writeFile(products);
    return deleted;
  }
}

module.exports = ProductManager;
