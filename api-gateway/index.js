const express = require("express");
const axios = require("axios");
const app = express();

app.get("/users", async (req, res) => {
  const response = await axios.get("http://user-service:3001/users");
  res.json(response.data);
});

app.get("/users/:id/orders", async (req, res) => {
  try {
    const user = await axios.get(`http://user-service:3001/users/${req.params.id}`);
    const orders = await axios.get(`http://order-service:3002/orders/user/${req.params.id}`);

    res.json({
      user: user.data,
      orders: orders.data
    });
  } catch (err) {
    res.status(404).json({ message: "User or Orders Not Found" });
  }
});

app.listen(3000, () => console.log("API Gateway running on port 3000"));
