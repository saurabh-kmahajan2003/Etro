// -------------------------
// 🌐 ETRO Fashion Backend
// -------------------------

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Load .env variables
dotenv.config();

// -------------------------
// ⚙️ App Setup
// -------------------------
const app = express();
app.use(cors());
app.use(express.json());

// -------------------------
// 🔒 API Key Middleware (Optional)
// -------------------------
const authenticateApiKey = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];
  const validApiKey = process.env.API_KEY;

  if (!validApiKey) return next(); // No API key set → development mode

  if (!apiKey) {
    return res.status(401).json({
      error: "API key required",
      message: "Please provide an API key in header: x-api-key",
    });
  }

  if (apiKey !== validApiKey) {
    return res.status(403).json({
      error: "Invalid API key",
      message: "The provided API key is incorrect",
    });
  }

  next();
};

// -------------------------
// 🧩 MongoDB Connection
// -------------------------
const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://fashion:Fashion@123@fashiondb.e01wwmx.mongodb.net/?appName=fashionDb";

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
    process.exit(1);
  });

// -------------------------
// 📦 Schema & Model
// -------------------------
const productSchema = new mongoose.Schema(
  {
    id: Number,
    procuct_name: String, // (intentional typo — matches your DB field)
    title: String,
    image: String,
    description: String,
    price: Number,
  },
  { collection: "fashionCollection" } // exact collection name
);

const Product = mongoose.model("Product", productSchema);

// -------------------------
// 🩺 Health Check
// -------------------------
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "ETRO Fashion API is running",
    timestamp: new Date().toISOString(),
  });
});

// -------------------------
// 🧠 API Routes
// -------------------------

// Get all products
app.get("/api/products", authenticateApiKey, async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get single product by ID
app.get("/api/products/:id", authenticateApiKey, async (req, res) => {
  try {
    const product = await Product.findOne({ id: parseInt(req.params.id) });
    if (!product)
      return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ error: error.message });
  }
});

// Search products by name or description
app.get("/api/products/search/:query", authenticateApiKey, async (req, res) => {
  try {
    const products = await Product.find({
      $or: [
        { procuct_name: { $regex: req.params.query, $options: "i" } },
        { description: { $regex: req.params.query, $options: "i" } },
      ],
    });
    res.json(products);
  } catch (error) {
    console.error("Error searching products:", error);
    res.status(500).json({ error: error.message });
  }
});

// Optional: Seed sample products into DB
app.post("/api/products/seed", async (req, res) => {
  try {
    const sampleProducts = [
      {
        id: 1,
        procuct_name: "Elegant Silk Dress",
        title: "Ms",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
        description:
          "A stunning silk dress that combines elegance with contemporary style.",
        price: 299.99,
      },
      {
        id: 2,
        procuct_name: "Designer Handbag",
        title: "Dr",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
        description: "Luxury designer handbag with premium leather finish.",
        price: 199.99,
      },
    ];
    await Product.insertMany(sampleProducts);
    res.json({ message: "✅ Sample data inserted successfully" });
  } catch (error) {
    console.error("Error seeding data:", error);
    res.status(500).json({ error: error.message });
  }
});

// -------------------------
// 🚀 Start Server
// -------------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 ETRO Fashion API Server Running`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`🔗 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`📦 Products: http://localhost:${PORT}/api/products`);
  if (process.env.API_KEY) {
    console.log(`🔐 API Key Security: ENABLED`);
  } else {
    console.log(`⚠️  API Key Security: DISABLED (Dev Mode)`);
  }
});
