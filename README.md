# Student Attendance Management System 📋🏫

A web-based attendance management portal built with **Node.js**, **Express.js**, and **MongoDB**. Provides educational institutions with role-based interfaces for administrators and teachers to track daily attendance, manage student rosters, and generate attendance records.

[![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-Backend-lightgrey.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-brightgreen.svg)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 📌 Overview

Managing physical paper attendance rolls is prone to human error, tampering, and tedious end-of-semester record compilation.

This system replaces manual attendance workflows with an automated, responsive web interface that enables teachers to mark attendance in real-time, view assigned class schedules, and review historical attendance percentage metrics.

---

## ✨ Key Features

- 👨‍🏫 **Teacher Portal:**
  - Secure login with Employee ID.
  - View assigned classes and subject sections.
  - Mark daily attendance (Present / Absent) for enrolled students.
  - Interactive dashboard showing attendance trends.

- ⚙️ **Administrative Dashboard:**
  - Onboard teachers and assign class schedules.
  - Enroll students into classes and sections.
  - Search and filter historical attendance records across dates and subjects.

- 📊 **Record Analytics:**
  - Instant calculation of student attendance percentages.
  - Visual flags for students below attendance criteria thresholds.

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose ODM
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (Fetch API)
- **Architecture:** MVC (Model-View-Controller) / RESTful Service

---

## 📂 Project Structure

```
├── config/
│   └── db.js                 # MongoDB connection logic
├── models/
│   ├── Teacher.js            # Teacher schema & assigned classes
│   ├── Student.js            # Student profile schema
│   └── Attendance.js         # Daily attendance records
├── public/                   # Frontend client pages
│   ├── login.html            # Teacher authentication
│   ├── dashboard.html        # Teacher attendance marking view
│   ├── records.html          # Historical attendance logs
│   ├── profile.html          # Teacher profile view
│   └── admin-dashboard.html  # Administrative management
├── routes/
│   └── adminRoutes.js        # Admin teacher & schedule endpoints
├── .gitignore                # Ignored files (node_modules, logs)
└── server.js                 # Express server & API endpoints
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB running locally or on MongoDB Atlas

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/rashmipandey870/Attendance-Management-System.git
   cd Attendance-Management-System
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   node server.js
   ```
   *The application will launch on `http://localhost:5000`.*

4. **Access the portal:**
   - Teacher Login: `http://localhost:5000/login.html`
   - Admin Portal: `http://localhost:5000/admin-login.html`

---

## 👩‍💻 Author
**Rashmi Pandey**  
- [GitHub](https://github.com/rashmipandey870)  
- [LinkedIn](https://www.linkedin.com/in/rashmipandey870)
