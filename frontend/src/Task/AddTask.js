import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  TextField,
  Button,
  Snackbar,
  Alert,
  Box,
  Paper,
  Autocomplete,
} from '@mui/material';

const AddTask = () => {
  const [taskData, setTaskData] = useState({
    title: '',
    description: '',
    assignedTo: null,
    eta: '',
    project: null,
  });

  const [employeeList, setEmployeeList] = useState([]);
  const [referenceImages, setReferenceImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [projectList, setProjectList] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/GetEmployee');
        const data = await res.json();
        setEmployeeList(data);
      } catch (error) {
        console.error('Error fetching employees:', error);
      }
    };

    fetchEmployees();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/GetProjects');
      const data = await res.json();
      setProjectList(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };
  
  fetchProjects();
  

  const handleChange = (e) => {
    setTaskData({ ...taskData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setReferenceImages(files);

    const previews = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls(previews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', taskData.title);
    formData.append('description', taskData.description);
    formData.append('eta', taskData.eta);
    if (taskData.assignedTo) {
      formData.append('assignedTo', taskData.assignedTo._id);
    }
    referenceImages.forEach((file) => {
      formData.append('referenceImages', file);
    });

    if (taskData.project) {
      formData.append('project', taskData.project._id);
    }
    

    try {
      const response = await fetch('http://localhost:5000/api/CreateTask', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Task added successfully.',
          confirmButtonColor: '#3085d6',
        });

        setTaskData({
          title: '',
          description: '',
          assignedTo: null,
          eta: '',
          project: null,
        });
        setReferenceImages([]);
        setPreviewUrls([]);
        setSnackbarMessage('Task added successfully.');
        setSnackbarOpen(true);
        setTimeout(() => {
          navigate('/');
        }, 1000);
         }  else {
          // Show validation errors
          const errorMessages = data.errors
            ? data.errors.join(', ') // Concatenate errors if they exist
            : data.error || 'Something went wrong!';
    
          setSnackbarMessage(errorMessages);
          setSnackbarOpen(true);
        }
    } catch (error) {
      console.error('Error submitting form:', error);
      Swal.fire({
        icon: 'error',
        title: 'Server Error',
        text: 'Please try again later.',
        confirmButtonColor: '#d33',
      });
      setSnackbarMessage('Server error. Please try again later.');
      setSnackbarOpen(true);
    }
  };

  return (
    <>
      <Container maxWidth="sm">
        <Paper elevation={3} sx={{ p: 4, mt: 5 }}>
          <Typography variant="h5" gutterBottom>
            Add New Task
          </Typography>

          <Box display="flex" gap={2} flexWrap="wrap" mb={2}>
            {previewUrls.map((url, index) => (
              <img key={index} src={url} alt={`Reference ${index}`} width="100" height="100" />
            ))}
          </Box>

          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
            <Button variant="contained" component="label" sx={{ mb: 2 }}>
              Upload Reference Images
              <input
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={handleImageChange}
              />
            </Button>

            <TextField
              fullWidth
              label="Title"
              name="title"
              value={taskData.title}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={taskData.description}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="ETA"
              name="eta"
              type="date"
              value={taskData.eta}
              onChange={handleChange}
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
            <Autocomplete
              options={employeeList}
              getOptionLabel={(option) => option.name}
              value={taskData.assignedTo}
              onChange={(event, newValue) => {
                setTaskData({ ...taskData, assignedTo: newValue });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Assign to Employee"
                  margin="normal"
                  fullWidth
                />
              )}
            />

<Autocomplete
  options={projectList}
  getOptionLabel={(option) => option.title}
  value={taskData.project}
  onChange={(event, newValue) => {
    setTaskData({ ...taskData, project: newValue });
  }}
  renderInput={(params) => (
    <TextField
      {...params}
      label="Select Project"
      margin="normal"
      fullWidth
      required
    />
  )}
/>


            <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
              Add Task
            </Button>
          </Box>
        </Paper>
      </Container>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="error" sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default AddTask;
