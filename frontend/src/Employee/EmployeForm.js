import React, { useState } from 'react';
import Swal from 'sweetalert2';
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Autocomplete,
  Paper,
  Avatar,
  Snackbar,Alert
} from '@mui/material';
import { useNavigate } from 'react-router-dom';



const EmployeeForm = () => {
  const [employeeData, setEmployeeData] = useState({
    name: '',
    email: '',
    position: '',
  });

  const navigate = useNavigate()

  const [profileImage, setProfileImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
const [snackbarMessage, setSnackbarMessage] = useState('');

const roles = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'UI/UX Designer',
  'QA Engineer',
  'DevOps Engineer',
  'Project Manager',
  'Product Manager',
  'Business Analyst',
  'Technical Lead'
];


  const handleChange = (e) => {
    setEmployeeData({ ...employeeData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setProfileImage(file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const formData = new FormData();
    formData.append('name', employeeData.name);
    formData.append('email', employeeData.email);
    formData.append('position', employeeData.position);
    if (profileImage) {
      formData.append('profileImage', profileImage);
    }
  
    try {
      const response = await fetch('http://localhost:5000/api/AddEmployee', {
        method: 'POST',
        body: formData
      });
  
      const data = await response.json();
  
      if (response.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Employee added successfully.',
          confirmButtonColor: '#3085d6'
        });
  
        setEmployeeData({ name: '', email: '', position: '' });
        setProfileImage(null);
        setPreviewUrl(null);

        setTimeout(() => {
          navigate('/');
        }, 1000);

      } else {
        // Extract error messages from Mongoose-style validation
        const errorMessages = typeof data === 'object' && data.errors
          ? Object.values(data.errors).map(err => err.message).join(', ')
          : data.error || 'Something went wrong!';
  
        setSnackbarMessage(errorMessages);
        setSnackbarOpen(true);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSnackbarMessage('Server error. Please try again later.');
      setSnackbarOpen(true);
    }
  };
      
  return (
    <>
    
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 5 }}>
        <Typography variant="h5" gutterBottom>
          Add New Employee
        </Typography>

        <Box display="flex" justifyContent="center" mb={2}>
  <Avatar
    src={previewUrl}
    sx={{
      width: 100, // Set width of the image
      height: 100, // Set height of the image (making it a square)
      objectFit: 'cover', // Ensures the image fills the container while maintaining its aspect ratio
    }}
  />
</Box>


        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
          <Button
            variant="contained"
            component="label"
            sx={{ mb: 2 }}
          >
            Upload Profile Image
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleImageChange}
            />
          </Button>

          <TextField
            fullWidth
            label="Name"
            name="name"
            value={employeeData.name}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            type='email'
            value={employeeData.email}
            onChange={handleChange}
            margin="normal"
            required
          />
          <Autocomplete
  fullWidth
  options={roles}
  value={employeeData.position}
  onChange={(event, newValue) => {
    setEmployeeData({ ...employeeData, position: newValue || '' });
  }}
  renderInput={(params) => (
    <TextField
      {...params}
      label="Position"
      name="position"
      margin="normal"
      required
    />
  )}
/>


          <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
            Add Employee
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

export default EmployeeForm;
