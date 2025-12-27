const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let trades = [];

/* ===== REGISTER ===== */
app.post("/register", (req, res) => {
  const { username, password } = req.body;
  users.push({ username, password, balance: 10000 });
  res.json({ status: "ok" });
});

/* ===== LOGIN ===== */
app.post("/login", (req, res) => {
  const user = users.find(
    u => u.username === req.body.username && u.password === req.body.password
  );
  if (!user) return res.status(401).json({ error: "Invalid login" });
  res.json(user);
});

/* ===== PLACE TRADE ===== */
app.post("/trade", (req, res) => {
  const trade = {
    user: req.body.user,
    symbol: req.body.symbol,
    type: req.body.type,
    lot: req.body.lot,
    pnl: (Math.random() * 20 - 10).toFixed(2)
  };
  trades.push(trade);
  res.json(trade);
});

/* ===== GET POSITIONS ===== */
app.get("/trades", (req, res) => {
  res.json(trades);
});

/* ===== ADMIN PANEL ===== */
app.get("/admin/users", (req, res) => {
  res.json(users);
});

app.get("/admin/trades", (req, res) => {
  res.json(trades);
});

app.listen(3000, () => {
  console.log("SYSTEM TRADER backend running on port 3000");
});