import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    rollNumber: { type: Number, required: true, unique: true },
    age: { type: Number, required: true, min: 15, max: 100 },
    branch: { type: String, required: true, trim: true },
    semester: { type: Number, default: 3, min: 1, max: 8 },
    email: { type: String, required: true, trim: true, lowercase: true }
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema, "students");
export default Student;
