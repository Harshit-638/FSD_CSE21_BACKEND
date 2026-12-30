import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required."],
      trim: true
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required."],
      unique: true,
      trim: true
    },
    branch: {
      type: String,
      required: [true, "Branch is required."],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required."],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address."]
    }
  },
  { timestamps: true }
);

const Student = mongoose.model("RegisteredStudent", studentSchema, "students");

app.post("/register", async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const rollNumber = String(req.body.rollNumber || "").trim();
    const branch = String(req.body.branch || "").trim();
    const email = String(req.body.email || "").trim();

    if (!name || !rollNumber || !branch || !email) {
      return res.status(400).json({
        success: false,
        message: "All fields (Name, Roll Number, Branch, Email) are required."
      });
    }

    const student = await Student.create({ name, rollNumber, branch, email });
    return res.status(201).json({
      success: true,
      message: "Student registered successfully!",
      student
    });
  } catch (error) {
    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0];
      const message =
        duplicateField === "rollNumber"
          ? "This roll number is already registered."
          : duplicateField === "email"
            ? "This email address is already registered."
            : "Student already exists.";
      return res.status(409).json({ success: false, message });
    }

    if (error.name === "ValidationError") {
      const message = Object.values(error.errors)
        .map((err) => err.message)
        .join(" ");
      return res.status(400).json({ success: false, message });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to register student."
    });
  }
});

app.get("/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: students.length,
      students
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to load registered students."
    });
  }
});

async function startServer() {
  await mongoose.connect(MONGO_URI);
  console.log("Connected to MongoDB:", MONGO_URI);
  app.listen(PORT, () => {
    console.log(`Student Registration server running at http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Database connection failed:", error.message);
  process.exit(1);
});
