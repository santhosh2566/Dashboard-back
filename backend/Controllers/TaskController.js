const Task = require('../Models/Task');

exports.createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, eta, project } = req.body;
    const images = req.files ? req.files.map(file => file.filename) : [];

    const task = new Task({
      title,
      description,
      assignedTo,
      eta,
      referenceImages: images,
      project
    });

    await task.save();
    res.status(201).json(task);
  } catch (err) {
    console.error('Task creation error:', err);

    if (err.name === 'ValidationError') {
      const errorMessages = Object.values(err.errors).map(err => err.message);
      return res.status(400).json({ errors: errorMessages });
    }

    res.status(500).json({ error: 'Server Error' });
  }
};


// GET all tasks
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate('assignedTo', 'name');
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

// UPDATE task
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { taskTitle, taskDescription, eta, assignedTo } = req.body;

    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    task.taskTitle = taskTitle;
    task.taskDescription = taskDescription;
    task.eta = eta;
    task.assignedTo = assignedTo;

    if (req.file) {
      // Delete old image if it exists
      if (task.referenceImage) {
        const oldPath = path.join(__dirname, '../uploads/', task.referenceImage);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }

      task.referenceImage = req.file.filename;
    }

    const updatedTask = await task.save();
    const populatedTask = await updatedTask.populate('assignedTo', 'name');
    res.json(populatedTask);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update task' });
  }
};

// DELETE task
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // Delete associated image if it exists
    if (task.referenceImage) {
      const filePath = path.join(__dirname, '../uploads/', task.referenceImage);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
};

exports.countTask = async (req, res) => {
  try {
    const count = await Task.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// controllers/TaskController.js
exports.getTaskss = async (req, res) => {
    try {
      const tasks = await Task.find().populate('assignedEmployee', 'name email');
      res.json(tasks);
    } catch (err) {
      res.status(500).json({ error: 'Server error' });
    }
  };

exports.fetchtasks = async (req, res) => {
    try {
      const tasks = await Task.find({ assignedTo: req.params.employeeId });
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: 'Error fetching tasks' });
    }
  };  
  


