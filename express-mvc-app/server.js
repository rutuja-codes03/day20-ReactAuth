const express = require("express");
const app = express();
const cors = require("cors");
const productRoutes = require("./src/routes/product.routes");
const authRoutes = require("./src/routes/auth.routes");

// middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

// routes
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

// server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});