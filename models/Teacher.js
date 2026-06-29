const mongoose = require("mongoose");

/*
  Teacher Schema
  This defines how teacher data will be stored in MongoDB
*/
const TeacherSchema = new mongoose.Schema(
  {
    empId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true
    },

    department: {
      type: String,
      required: true
    },

    classesAssigned: [
      {
        type: String
      }
    ]
  },
  {
    timestamps: true // adds createdAt & updatedAt automatically
  }
);

module.exports = mongoose.model("Teacher", TeacherSchema);
