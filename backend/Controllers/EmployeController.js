const Employee = require('../Models/Employee');
const path = require('path');
const fs = require('fs');

const addEmployee = async (req, res) => {
  try {
    const { name, email, position } = req.body;
    const profileImage = req.file ? req.file.filename : null;

    const newEmployee = new Employee({ name, email, position, profileImage });
    await newEmployee.save();

    res.status(201).json({ message: 'Employee added successfully', employee: newEmployee });

  } catch (error) {
    console.error('Error saving employee:', error);

    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      return res.status(400).json({ errors: error.errors });
    }

    // Handle duplicate email error (MongoDB unique constraint)
    if (error.code === 11000 && error.keyPattern?.email) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    // Generic server error
    res.status(500).json({ error: 'Server error while saving employee' });
  }
};


const getEmployee =  async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
};

const updateEmployee = async (req, res) => {
    try {
      const updatedData = {
        name: req.body.name,
        email: req.body.email,
        position: req.body.position,
      };
      if (req.file) {
        updatedData.profileImage = req.file.filename;
      }
  
      const updated = await Employee.findByIdAndUpdate(req.params.id, updatedData, {
        new: true,
      });
  
      res.json(updated);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to update employee' });
    }
  };

  const deleteEmployee = async (req, res) => {
    try {
      const employee = await Employee.findById(req.params.id);
      if (!employee) return res.status(404).json({ error: 'Employee not found' });
  
      // Delete profile image file
      if (employee.profileImage) {
        const imagePath = path.join(__dirname, '../uploads', employee.profileImage);
        fs.unlink(imagePath, (err) => {
          if (err) console.error('Error deleting image:', err);
        });
      }
  
      await Employee.findByIdAndDelete(req.params.id);
      res.json({ message: 'Employee deleted successfully' });
    } catch (error) {
      console.error('Delete error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };

  // routes/employee.js
const countEmployee = async (req, res) => {
  try {
    const count = await Employee.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};



module.exports = { addEmployee, getEmployee, updateEmployee, deleteEmployee, countEmployee };
