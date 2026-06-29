const mongoose = require("mongoose");

const ScheduleSchema = new mongoose.Schema({
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
  teacherName: String,

  className: String,   // Class 12
  section: String,     // A
  subject: String,     // Chemistry

  startTime: String,   // 09:00
  endTime: String,     // 09:45
  date: String         // 2026-01-18
});

module.exports = mongoose.model("Schedule", ScheduleSchema);
