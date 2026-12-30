import { Router } from "express";
import {
  listStudents,
  getStudentById,
  addStudent,
  editStudent,
  removeStudent
} from "../controllers/studentController.js";

const router = Router();

router.get("/", listStudents);
router.get("/:id", getStudentById);
router.post("/", addStudent);
router.put("/:id", editStudent);
router.delete("/:id", removeStudent);

export default router;
