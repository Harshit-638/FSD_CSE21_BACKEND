import mongoose from "mongoose";
import Student from "../models/Student.js";

export async function listStudents(req, res, next) {
  try {
    const filter = req.query.branch ? { branch: req.query.branch } : {};
    const records = await Student.find(filter).sort({ rollNumber: 1 });
    res.status(200).json({ success: true, count: records.length, data: records });
  } catch (err) {
    next(err);
  }
}

export async function getStudentById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID" });
    }
    const record = await Student.findById(id);
    if (!record) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    return res.status(200).json({ success: true, data: record });
  } catch (err) {
    return next(err);
  }
}

export async function addStudent(req, res) {
  try {
    const record = await Student.create(req.body);
    return res.status(201).json({ success: true, data: record });
  } catch (err) {
    const status = err.code === 11000 ? 409 : 400;
    const message = err.code === 11000 ? "Roll number already exists" : err.message;
    return res.status(status).json({ success: false, message });
  }
}

export async function editStudent(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID" });
    }
    const updated = await Student.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    return res.status(200).json({ success: true, data: updated });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ success: false, message: "Roll number already exists" });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ success: false, message: err.message });
    }
    return next(err);
  }
}

export async function removeStudent(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID" });
    }
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    return res.status(200).json({ success: true, message: "Student deleted", data: deleted });
  } catch (err) {
    return next(err);
  }
}
