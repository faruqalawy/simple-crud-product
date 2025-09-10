const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let products = [{ id: 1, name: "Kopi Gula Aren", quantity: 5, price: 20000, description: "Ini adalah campuran kopi, susu, dan gula aren" }];

// semua produk
app.get("/api/products", (req, res) => {
  res.json(products);
});

// tambah product
app.post("/api/products", (req, res) => {
  const { name, quantity, price, description } = req.body;
  const newProduct = {
    id: Date.now(),
    name,
    quantity: Number(quantity),
    price: Number(price),
    description
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Update product
app.put("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const { name, quantity, price, description } = req.body;

  const index = products.findIndex((p) => p.id == id);
  if (index === -1) {
    return res.status(404).json({ message: "Produk tidak ditemukan" });
  }

  products[index] = { ...products[index], name, quantity, price, description };
  res.json(products[index]);
});

// hapus produk
app.delete("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const index = products.findIndex((p) => p.id == id);
  if (index === -1) {
    return res.status(404).json({ message: "Produk tidak ditemukan" });
  }

  const deleted = products.splice(index, 1);
  res.json(deleted[0]);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
