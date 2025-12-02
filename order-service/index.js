const express = require("express");
const app = express();
app.use(express.json());

const orders = [
  { id: 101, userId: 1, item: "Laptop", price: 1200 },
  { id: 102, userId: 2, item: "Camera", price: 800 }
];

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.get("/orders/user/:userId", (req, res) => {
  const filtered = orders.filter(o => o.userId == req.params.userId);
  res.json(filtered);
});

app.listen(3002, () => console.log("Order Service running on port 3002"));