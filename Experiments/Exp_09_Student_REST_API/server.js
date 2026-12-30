import express from "express";
import mongoose from "mongoose";

const app = express();
const PORT = Number(process.env.PORT) || 3009;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB";

app.use(express.json());

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Student name is required"], trim: true },
    rollNumber: { type: Number, required: [true, "Roll number is required"], unique: true },
    age: { type: Number, required: true, min: 15, max: 100 },
    branch: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true }
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema, "students");

app.get("/", (req, res) => {
  res.json({
    experiment: "Exp_09_Student_REST_API",
    endpoints: [
      "GET /students",
      "GET /students/:id",
      "POST /students",
      "PUT /students/:id",
      "DELETE /students/:id"
    ]
  });
});

// GET all students (supports optional ?branch= filter)
app.get("/students", async (req, res) => {
  try {
    const query = req.query.branch ? { branch: req.query.branch } : {};
    const list = await Student.find(query).sort({ rollNumber: 1 });
    res.status(200).json({ success: true, total: list.length, students: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single student by MongoDB ObjectId
app.get("/students/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID" });
    }
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    return res.status(200).json({ success: true, student });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST create a new student
app.post("/students", async (req, res) => {
  try {
    const created = await Student.create(req.body);
    return res.status(201).json({ success: true, student: created });
  } catch (err) {
    const status = err.code === 11000 ? 409 : 400;
    const message = err.code === 11000 ? "Roll number already exists" : err.message;
    return res.status(status).json({ success: false, message });
  }
});

// PUT update a student by ID
app.put("/students/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID" });
    }
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    return res.status(200).json({ success: true, student: updated });
  } catch (err) {
    const status = err.code === 11000 ? 409 : 400;
    return res.status(status).json({ success: false, message: err.message });
  }
});

// DELETE remove a student by ID
app.delete("/students/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID" });
    }
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    return res.status(200).json({ success: true, message: "Student removed", student: deleted });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

async function startServer() {
  await mongoose.connect(MONGO_URI);
  console.log("Connected to MongoDB:", MONGO_URI);
  app.listen(PORT, () => {
    console.log(`Student REST API running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err.message);
  process.exit(1);
});
