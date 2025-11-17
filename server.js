// backend/server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const Tenant = require("./models/Tenant");
const Project = require("./models/Project");
const Task = require("./models/Task");

const app = express();
app.use(cors());
app.use(express.json());

// ⭐ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// ⭐ Register New Tenant
app.post("/api/register", async (req, res) => {
  try {
    const { name, email } = req.body;

    const exists = await Tenant.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const tenant = await Tenant.create({
      name,
      email
    });

    res.json({ message: "Registered successfully", tenant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ⭐ Get all tenants
app.get("/api/tenants", async (req, res) => {
  try {
    const tenants = await Tenant.find();
    res.json(tenants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ⭐ Get projects by tenantId
app.get("/api/projects/:tenantId", async (req, res) => {
  try {
    const tenantId = req.params.tenantId;

    const projects = await Project.find({ tenantId });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ⭐ Get tasks by tenantId
app.get("/api/tasks/:tenantId", async (req, res) => {
  try {
    const tenantId = req.params.tenantId;

    const tasks = await Task.find({ tenantId });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ⭐ Login route
app.post("/api/login", async (req, res) => {
  try {
    const { email } = req.body;

    const tenant = await Tenant.findOne({ email });
    if (!tenant) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: tenant._id, email: tenant.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      tenant,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// ⭐ Create Project
app.post("/api/add-project", async (req, res) => {
  try {
    const { tenantId, title } = req.body;

    const project = await Project.create({
      tenantId,
      title,
    });

    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ⭐ Create Task
app.post("/api/add-task", async (req, res) => {
  try {
    const { tenantId, title } = req.body;

    const task = await Task.create({
      tenantId,
      title,
    });

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ⭐ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
