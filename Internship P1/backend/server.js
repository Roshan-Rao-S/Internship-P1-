const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

const User = mongoose.model(
  "User",
  new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
  })
);

const JWT_SECRET = process.env.JWT_SECRET;

app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  console.log("New Registration Request:", { name, email, password });

  const u = await User.findOne({ email });
  if (u) return res.json({ msg: "exists" });

  const h = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: h });

  console.log("User Registered:", { name, email });

  res.json({ msg: "created" });
});

app.post("/signin", async (req, res) => {
  const { email, password } = req.body;
  const u = await User.findOne({ email });
  if (!u) return res.json({ msg: "notfound" });

  const m = await bcrypt.compare(password, u.password);
  if (!m) return res.json({ msg: "invalid" });

  const t = jwt.sign({ id: u._id }, JWT_SECRET, { expiresIn: "1h" });
  res.json({ msg: "success", token: t });
});

app.listen(4000, () => console.log("Server started on port 4000"));
