const express = require("express");
const app = express();
app.use(express.json());

const users = [
  { id: 1, name: "Ashikur Rahman" },
  { id: 2, name: "Jannatun Naim" }
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  user ? res.json(user) : res.status(404).json({ message: "User not found" });
});

app.listen(3001, () => console.log("User Service running on port 3001"));