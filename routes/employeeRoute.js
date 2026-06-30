const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// find all employees
router.get("/", async (req, res) => {
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//create new employee
router.post("/", async (req, res)=> {
    const { id, name, email, phone } = req.body;

    try {
        const newEmployee = new Employee({ id, name, email, phone });
        await newEmployee.save();
        res.status(201).json(newEmployee);
        console.log("Employee created successfully");
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
});

// update employee
router.put("/:id", async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: "after" }
        );
        res.json(employee);
        console.log("Employee updated successfully");
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// delete employee
router.delete("/:id", async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);
        res.json({ message: "Employee deleted successfully" });
        console.log("Employee deleted successfully");
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;