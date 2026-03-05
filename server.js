const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/ecommerceDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// Product Schema
const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  stock: Number
});

const Product = mongoose.model("Product", ProductSchema);


// CREATE Product
app.post("/products", async (req, res) => {
  const product = new Product(req.body);
  const saved = await product.save();
  res.send(saved);
});

// READ Products
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.send(products);
});


// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});