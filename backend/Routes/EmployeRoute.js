const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { addEmployee, getEmployee, updateEmployee, deleteEmployee, countEmployee } = require('../Controllers/EmployeController');

// Set up Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// POST /api/employees
router.post('/AddEmployee', upload.single('profileImage'), addEmployee);
router.get('/GetEmployee' , getEmployee)
router.put('/UpdateEmployee/:id', upload.single('profileImage'), updateEmployee)
router.delete('/DeleteEmployee/:id', deleteEmployee);
router.get('/CountEmployee', countEmployee)


module.exports = router;
