const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'], // Custom error message
    minlength: [3, 'Title must be at least 3 characters long'], // Custom error message
  },
  description: {
    type: String,
    required: [true, 'Description is required'], // Custom error message
    maxlength: [500, 'Description cannot exceed 500 characters'], // Custom error message
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: [true, 'Assigned Employee is required'], // Custom error message
  },
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: [true, 'Project is required'],
  },
  
  eta: {
    type: Date,
    required: [true, 'ETA is required'], // Custom error message
    validate: {
      validator: function (v) {
        return v > new Date(); // Ensure ETA is in the future
      },
      message: 'ETA must be a future date', // Custom error message
    },
  },
  referenceImages: {
    type: [String],
    validate: {
      validator: function (v) {
        return Array.isArray(v) && v.length <= 5; // Limit reference images to a maximum of 5
      },
      message: 'You can only upload up to 5 images', // Custom error message
    },
  },
});

// Export the model
module.exports = mongoose.model('Task', taskSchema, 'task');
