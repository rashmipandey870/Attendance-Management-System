const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");

/* ================= SAVE ATTENDANCE ================= */
router.post("/save", async (req, res) => {
  try {
    const { className, section, date, records } = req.body;

    // 🔒 Prevent duplicate attendance
    const existing = await Attendance.findOne({ className, section, date });
    if (existing) {
      return res.status(400).json({
        message: "Attendance already taken for this class on this date"
      });
    }

    const attendance = new Attendance({
      className,
      section,
      date,
      records
    });

    await attendance.save();
    res.json({ message: "Attendance saved successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= GET RECORDS ================= */
router.get("/records", async (req, res) => {
  const { className, section, date } = req.query;

  try {
    const data = await Attendance.findOne({ className, section, date });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= ATTENDANCE PERCENTAGE ================= */
router.get("/percentage/:rollNo", async (req, res) => {
  try {
    const rollNo = req.params.rollNo;

    const totalDays = await Attendance.countDocuments({
      "records.rollNo": rollNo
    });

    const presentDays = await Attendance.countDocuments({
      records: { $elemMatch: { rollNo, status: "Present" } }
    });

    const percentage =
      totalDays === 0 ? 0 : Math.round((presentDays / totalDays) * 100);

    res.json({ rollNo, percentage });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
