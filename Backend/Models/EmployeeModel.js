const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  employeeId: {
    type: String,
    unique: true
  },
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    unique: true
  },
  phoneNumber: String,
  department: String,
  designation: String,
  salary: Number,
  dateOfJoining: Date,
  employmentType: String,
  status: String
});

module.exports = mongoose.model("Employee", employeeSchema);