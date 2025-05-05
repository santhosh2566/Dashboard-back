const express = require('express');
const router = express.Router();
const projectController = require('../Controllers/ProjectController');
const multer = require('multer');

// Set up storage for uploaded images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Ensure this folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Routes
router.post('/AddProject', upload.single('projectImage'), projectController.addProject);
router.get('/GetProjects', projectController.getProjects);
router.put('/UpdateProject/:id', upload.single('projectImage'), projectController.updateProject);
router.delete('/DeleteProject/:id', projectController.deleteProject);
router.get('/CountProject', projectController.countProject )
router.get('/StatusCount', projectController.getProjectStatusCounts)
router.get('/projects-by-status', projectController.getProjectsByStatus);

module.exports = router;
