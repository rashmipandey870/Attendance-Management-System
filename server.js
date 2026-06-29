// ================= IMPORTS =================
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Models
const Teacher = require("./models/Teacher");
const Student = require("./models/Student");
const Attendance = require("./models/Attendance");

// Routes
const adminRoutes = require("./routes/adminRoutes");

// ================= APP INIT =================
const app = express();
const PORT = 5000;

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // serves HTML files
app.use("/admin", adminRoutes);    // ADMIN APIs

// ================= DATABASE =================
connectDB();

// ================= TEACHER LOGIN =================
app.post("/login", async (req, res) => {
  try {
    const { empId, password } = req.body;

    const teacher = await Teacher.findOne({ empId, password });
    if (!teacher) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      teacher: {
        id: teacher._id,
        name: teacher.name,
        empId: teacher.empId,
        email: teacher.email,
        department: teacher.department,
        classesAssigned: teacher.classesAssigned || []
      }
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= GET STUDENTS =================
app.get("/students", async (req, res) => {
  try {
    const { className, section } = req.query;
    const students = await Student.find({ className, section });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= SAVE ATTENDANCE =================
app.post("/attendance/save", async (req, res) => {
  try {
    const { className, section, date, records } = req.body;

    if (!records || records.length === 0) {
      return res.status(400).json({ message: "No attendance data" });
    }

    const already = await Attendance.findOne({ className, section, date });
    if (already) {
      return res.status(400).json({
        message: "Attendance already taken for this date"
      });
    }

    await Attendance.create({ className, section, date, records });
    res.json({ message: "Attendance saved successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= GET ATTENDANCE RECORDS =================
app.get("/attendance/records", async (req, res) => {
  try {
    const { className, section, date } = req.query;
    const data = await Attendance.findOne({ className, section, date });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= ATTENDANCE PERCENTAGE =================
app.get("/attendance/percentage/:rollNo", async (req, res) => {
  try {
    const rollNo = req.params.rollNo;

    const total = await Attendance.countDocuments({
      "records.rollNo": rollNo
    });

    const present = await Attendance.countDocuments({
      records: { $elemMatch: { rollNo, status: "Present" } }
    });

    const percentage = total === 0 ? 0 : Math.round((present / total) * 100);
    res.json({ percentage });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= START SERVER =================
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
