const express = require("express");
const Admin = require("../models/Admin");
const Teacher = require("../models/Teacher");
const Schedule = require("../models/Schedule");

const router = express.Router();

/* ================= ADMIN LOGIN ================= */
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const admin = await Admin.findOne({ username, password });
    if (!admin) {
      return res.status(401).json({
        message: "Invalid admin credentials"
      });
    }

    res.json({ admin });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ================= ADD TEACHER ================= */
router.post("/add-teacher", async (req, res) => {
  try {
    const existing = await Teacher.findOne({ empId: req.body.empId });
    if (existing) {
      return res.status(400).json({
        message: "Teacher already exists"
      });
    }

    const teacher = await Teacher.create(req.body);
    res.json({
      message: "Teacher added successfully",
      teacher
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ================= ASSIGN SCHEDULE ================= */
router.post("/assign-schedule", async (req, res) => {
  try {
    const schedule = await Schedule.create(req.body);
    res.json({
      message: "Schedule assigned successfully",
      schedule
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ================= GET TEACHER SCHEDULE ================= */
router.get("/teacher-schedule/:teacherId", async (req, res) => {
  try {
    const data = await Schedule.find({
      teacherId: req.params.teacherId
    });

    res.json(data);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
