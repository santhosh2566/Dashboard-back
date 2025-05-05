import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Paper,
  Avatar,
  Snackbar,
  Alert,
  Autocomplete,
} from '@mui/material';

const ProjectForm = () => {
  const [projectData, setProjectData] = useState({
    title: '',
    description: '',
    startdate: '',
    enddate: '',
    assignedTo: null,
  });

  const [employeeList, setEmployeeList] = useState([]);
  const [projectImage, setProjectImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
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

  const handleChange = (e) => {
    setProjectData({ ...projectData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setProjectImage(file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewUrl(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', projectData.title);
    formData.append('description', projectData.description);
    formData.append('startdate', projectData.startdate);
    formData.append('enddate', projectData.enddate);
    if (projectData.assignedTo) {
      formData.append('assignedTo', projectData.assignedTo._id);
    }
    if (projectImage) {
      formData.append('projectImage', projectImage);
    }

    try {
      const response = await fetch('http://localhost:5000/api/AddProject', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Project added successfully.',
          confirmButtonColor: '#3085d6',
        });

        setProjectData({
          title: '',
          description: '',
          startdate: '',
          enddate: '',
          assignedTo: null,
        });
        setProjectImage(null);
        setPreviewUrl(null);

        setTimeout(() => {
          navigate('/');
        }, 1000);

      } else {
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
    }
  };

  return (
    <>
      <Container maxWidth="sm">
        <Paper elevation={3} sx={{ p: 4, mt: 5 }}>
          <Typography variant="h5" gutterBottom>
            Add New Project
          </Typography>

          <Box display="flex" justifyContent="center" mb={2}>
            <Avatar src={previewUrl} sx={{ width: 100, height: 100 }} />
          </Box>

          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
            <Button variant="contained" component="label" sx={{ mb: 2 }}>
              Upload Project Logo
              <input type="file" accept="image/*" hidden onChange={handleImageChange} />
            </Button>

            <TextField
              fullWidth
              label="Title"
              name="title"
              value={projectData.title}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={projectData.description}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Start Date"
              name="startdate"
              type="date"
              value={projectData.startdate}
              onChange={handleChange}
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
            <TextField
              fullWidth
              label="End Date"
              name="enddate"
              type="date"
              value={projectData.enddate}
              onChange={handleChange}
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
            <Autocomplete
              options={employeeList}
              getOptionLabel={(option) => option.name}
              value={projectData.assignedTo}
              onChange={(event, newValue) => {
                setProjectData({ ...projectData, assignedTo: newValue });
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

            <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
              Add Project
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

export default ProjectForm;
