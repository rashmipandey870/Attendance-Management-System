const mongoose = require("mongoose");

/*
  Student Schema
  Stores basic student details
*/
const StudentSchema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: true,
      trim: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    className: {
      type: String,
      required: true
    },

    section: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Student", StudentSchema);
