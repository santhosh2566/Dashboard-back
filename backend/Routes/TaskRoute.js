const express = require('express');
const router = express.Router();
const taskController = require('../Controllers/TaskController');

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



router.post('/CreateTask', upload.array('referenceImages', 5), taskController.createTask);
router.get('/GetTasks', taskController.getTasks);
router.put('/UpdateTask/:id', upload.single('referenceImage'), taskController.updateTask);
router.delete('/DeleteTask/:id', taskController.deleteTask);
router.get('/CountTask', taskController.countTask )
router.get('/tasksByEmployee/:employeeId', taskController.fetchtasks)

module.exports = router;
