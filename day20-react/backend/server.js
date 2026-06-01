const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/api/auth", authRoutes);

const products = [

  {
    _id: "1",
    name: "Laptop",
    price: 50000,
    category: "Electronics",
    description: "Good laptop",
  },

  {
    _id: "2",
    name: "Phone",
    price: 20000,
    category: "Mobile",
    description: "Smart phone",
  },
  {
    _id: "3",
    name: "Earphone",
    price: 2000,
    category: "Earphones",
    description: "Earphones Bluetooth",
  },

];

app.get("/api/products", (req, res) => {

  res.json(products);

});

app.get("/api/products/:id", (req, res) => {

  const product = products.find(
    p => p._id === req.params.id
  );

  res.json(product);

});

app.listen(5000, () => {

  console.log("Server running on port 5000");

});