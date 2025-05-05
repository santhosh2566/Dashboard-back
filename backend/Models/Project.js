const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'], // Custom error message
  },
  description: {
    type: String,
    required: [true, 'Description is required'], // Custom error message
  },
  startdate: {
    type: Date,
    required: [true, 'Start date is required'], // Custom error message
  },
  enddate: {
    type: Date,
    required: [true, 'End date is required'], // Custom error message
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee', // assuming you already have an Employee model
    required: [false, 'Assigned employee is required'], // Custom error message (optional field)
  },
  projectImage: {
    type: String,
    required: [false, 'Project image is required'], // Custom error message (optional field)
  },
  process: {
    type: String,
    enum: {
      values: ['Not Started', 'In Progress', 'Completed'],
      message: '{VALUE} is not a valid process status', // Custom error message for enum validation
    },
    default: 'Not Started',
  },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema, 'project');
