const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Employee name is required'],
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    match: [/\S+@\S+\.\S+/, 'Email is invalid']
  },
  position: {
    type: String,
    required: [true, 'Position is required'],
    minlength: [2, 'Position must be at least 2 characters'],
    maxlength: [50, 'Position cannot exceed 50 characters']
  },
  profileImage: {
    type: String,
    default: null // optional field
  }
});

module.exports = mongoose.model('Employee', employeeSchema, 'employee');
