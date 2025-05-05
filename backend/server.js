const express = require('express');
/* const dotenv = require('dotenv');
 */const path = require('path');
const connectDB = require('./Database/DB');
const employeeRoutes = require('./Routes/EmployeRoute');
const cors = require('cors');
const projectRoutes = require('./Routes/ProjectRoute')
const taskRoutes = require('./Routes/TaskRoute')

// Load environment variables
/* dotenv.config();
 */

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/', employeeRoutes);
app.use('/api', projectRoutes)
app.use('/api', taskRoutes)

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
