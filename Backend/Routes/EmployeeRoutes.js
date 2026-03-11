const express = require("express");
const router = express.Router();
const Employee = require("../Models/EmployeeModel");


// ADD EMPLOYEE
router.post("/employees", async (req, res) => {
  try {
    const employee = new Employee(req.body);
    await employee.save();
    res.json(employee);
  } catch (err) {
    res.status(500).json(err);
  }
});


// GET ALL EMPLOYEES
router.get("/employees", async (req, res) => {
  const data = await Employee.find();
  res.json(data);
});


// UPDATE EMPLOYEE
router.put("/employees/:id", async (req, res) => {
  const updated = await Employee.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});


// DELETE EMPLOYEE
router.delete("/employees/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
});


// SEARCH EMPLOYEE
router.get("/employees/search/:name", async (req, res) => {
  const data = await Employee.find({
    fullName: { $regex: req.params.name, $options: "i" }
  });
  res.json(data);
});

module.exports = router;