const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// الاتصال بقاعدة البيانات
mongoose
  .connect("mongodb://127.0.0.1:27017/mean-products", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// تعريف الموديل للمنتجات
const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
});

const Product = mongoose.model("Product", ProductSchema);

// إنشاء Route لجلب المنتجات
app.get("/api/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// إضافة منتجات ثابتة عند البداية (مرة واحدة)
app.get("/api/add-sample-products", async (req, res) => {
  const sampleProducts = [
    { name: "Product 1", price: 100, description: "Description 1" },
    { name: "Product 2", price: 200, description: "Description 2" },
    { name: "Product 3", price: 300, description: "Description 3" },
  ];
  await Product.insertMany(sampleProducts);
  res.send("Sample products added");
});

// تشغيل السيرفر
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
