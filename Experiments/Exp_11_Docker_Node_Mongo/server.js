import express from "express";
import mongoose from "mongoose";

const app = express();
const PORT = Number(process.env.PORT) || 3011;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB";

app.use(express.json());

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    rollNumber: { type: Number, required: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    age: { type: Number, required: true, min: 15 },
    branch: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

const Student = mongoose.model("DockerStudent", studentSchema, "students");

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    mongoConnected: mongoose.connection.readyState === 1
  });
});

app.get("/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: students });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post("/students", async (req, res) => {
  try {
    const created = await Student.create(req.body);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

async function start() {
  await mongoose.connect(MONGO_URI);
  console.log("Connected to MongoDB:", MONGO_URI);
  const server = app.listen(PORT, () => {
    console.log(`Dockerized Node + MongoDB service running on port ${PORT}`);
  });

  async function shutdown(signal) {
    console.log(`Received ${signal}. Closing server and MongoDB connection...`);
    server.close(async () => {
      await mongoose.connection.close();
      process.exit(0);
    });
  }

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

start().catch((err) => {
  console.error("Startup error:", err.message);
  process.exit(1);
});
