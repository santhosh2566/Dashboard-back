const Project = require('../Models/Project');
const path = require('path');
const fs = require('fs');

// Add a new project
exports.addProject = async (req, res) => {
  try {
    const { title, description, startdate, enddate, assignedTo } = req.body;
    const projectImage = req.file ? req.file.filename : null;

    const newProject = new Project({
      title,
      description,
      startdate,
      enddate,
      assignedTo,
      projectImage
    });

    // Save the project to the database
    const savedProject = await newProject.save();

    // Return the saved project on success
    res.status(201).json(savedProject);

  } catch (error) {
    console.error('Error adding project:', error);

    // If there are validation errors, send them to the client
    if (error.name === 'ValidationError') {
      const errorMessages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ errors: errorMessages });
    }

    // Generic server error
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get all projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate('assignedTo', 'name email profileImage');
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};


// 👉 Update Project
exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedFields = {
      title: req.body.title,
      description: req.body.description,
      startdate: req.body.startdate,
      enddate: req.body.enddate,
      process: req.body.process,
      assignedTo: req.body.assignedTo,
    };

    // If a new image is uploaded, replace the old one
    if (req.file) {
      const existingProject = await Project.findById(id);
      if (existingProject.projectImage) {
        const oldPath = path.join(__dirname, '..', 'uploads', existingProject.projectImage);
        fs.unlink(oldPath, (err) => {
          if (err) console.error('Error deleting old image:', err);
        });
      }
      updatedFields.projectImage = req.file.filename;
    }

    const updatedProject = await Project.findByIdAndUpdate(id, updatedFields, { new: true })
    .populate('assignedTo', 'name email profileImage');
  res.json(updatedProject);
      res.json(updatedProject);
  } catch (err) {
    console.error('Update Project Error:', err);
    res.status(500).json({ error: 'Server Error' });
  }
};

// 👉 Delete Project
exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ error: 'Project not found' });

    // Delete image
    if (project.projectImage) {
      const filePath = path.join(__dirname, '..', 'uploads', project.projectImage);
      fs.unlink(filePath, (err) => {
        if (err) console.error('Error deleting image:', err);
      });
    }

    await Project.findByIdAndDelete(id);
    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    console.error('Delete Project Error:', err);
    res.status(500).json({ error: 'Server Error' });
  }
};

exports.countProject = async (req, res) => {
  try {
    const count = await Project.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getProjectStatusCounts = async (req, res) => {
  try {
    const statusCounts = await Project.aggregate([
      {
        $group: {
          _id: "$process",
          count: { $sum: 1 }
        }
      }
    ]);

    // Format as object { "Not Started": 1, "In Progress": 2, ... }
    const counts = {
      "Not Started": 0,
      "In Progress": 0,
      "Completed": 0
    };

    statusCounts.forEach(item => {
      counts[item._id] = item.count;
    });

    res.status(200).json(counts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching project counts", error });
  }
};

// Get projects by status
exports.getProjectsByStatus = async (req, res) => {
  try {
    const { status } = req.query;

    if (!status) {
      return res.status(400).json({ error: 'Status query is required' });
    }

    const projects = await Project.find({ process: status }).populate('assignedTo', 'name email profileImage');
    res.json(projects);
  } catch (err) {
    console.error('Error fetching projects by status:', err);
    res.status(500).json({ error: 'Server Error' });
  }
};


