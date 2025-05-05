import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Box,
  Autocomplete,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  CircularProgress,
  Paper,
} from '@mui/material';

const ViewEmployees = () => {
  const [employees, setEmployees] = useState([]);  
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [updatedImage, setUpdatedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [tasks, setTasks] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate()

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
    
  

  const fetchEmployees = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/GetEmployee');
      const data = await res.json();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/GetTasks');
      const data = await res.json();
      setTasks(Array.isArray(data) ? data : []); // Ensure it's always an array
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  useEffect(() => {
    fetchEmployees();
    fetchTasks();
  }, []);

  const handleOpen = (employee) => {
    setSelectedEmployee({ ...employee }); // make a copy
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedEmployee(null);
  };

  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append('name', selectedEmployee.name);
    formData.append('email', selectedEmployee.email);
    formData.append('position', selectedEmployee.position);
    if (updatedImage) {
      formData.append('profileImage', updatedImage);
    }

    try {
      const res = await fetch(`http://localhost:5000/api/UpdateEmployee/${selectedEmployee._id}`, {
        method: 'PUT',
        body: formData,
      });

      const result = await res.json();

      if (res.ok) {
        setEmployees((prev) =>
          prev.map((emp) =>
            emp._id === selectedEmployee._id ? result : emp
          )
        );
        handleClose();

        Swal.fire({
          icon: 'success',
          title: 'Employee Updated!',
          text: 'The employee details have been successfully updated.',
          confirmButtonText: 'OK',
        });

         setTimeout(() => {
        }, 1000); 

      } else {
        Swal.fire({
          icon: 'error',
          title: 'Update Failed!',
          text: result.error || 'Something went wrong while updating the employee.',
          confirmButtonText: 'Try Again',
        });
      }
    } catch (error) {
      console.error('Update error:', error);

      Swal.fire({
        icon: 'error',
        title: 'Server Error!',
        text: 'There was an issue with the server. Please try again later.',
        confirmButtonText: 'Close',
      });
    }
  };

  const handleChange = (e) => {
    setSelectedEmployee({
      ...selectedEmployee,
      [e.target.name]: e.target.value,
    });
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This employee will be deleted permanently!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`http://localhost:5000/api/DeleteEmployee/${id}`, {
            method: 'DELETE',
          });

          const data = await res.json();

          if (res.ok) {
            setEmployees((prev) => prev.filter((emp) => emp._id !== id));
            Swal.fire('Deleted!', 'Employee has been removed.', 'success');

            setTimeout(() => {
            }, 1000);

          } else {
            Swal.fire('Error!', data.error || 'Failed to delete employee.', 'error');
          }
        } catch (err) {
          console.error('Delete error:', err);
          Swal.fire('Error!', 'Server error occurred.', 'error');
        }
      }
    });
  };

  const handleEditImageChange = (e) => {
    const file = e.target.files[0];
    setUpdatedImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };


  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h5" gutterBottom>
        Employee Directory
      </Typography>

      <Autocomplete
  options={employees}
  getOptionLabel={(option) => option.name}
  onInputChange={(e, newInputValue) => setSearchTerm(newInputValue)}
  sx={{
    width: '100%',
    maxWidth: 600,
    margin: '0 auto 24px',
    '& .MuiInputBase-root': {
      borderRadius: '50px',
      boxShadow: 3,
      paddingLeft: '12px',
      paddingRight: '12px',
      backgroundColor: 'white',
      '&:hover': {
        boxShadow: 6,
      },
    },
  }}
  renderInput={(params) => (
    <TextField
      {...params}
      label=""
      placeholder="Search employees..."
      variant="outlined"
      InputProps={{
        ...params.InputProps,
        disableUnderline: true,
      }}
    />
  )}
/>


      {loading ? (
        <CircularProgress />
      ) : (
<Grid container spacing={3}>
  {employees
    .filter((emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .map((emp) => {
      const employeeTasks = tasks.filter(
        (task) => task.assignedTo?._id === emp._id
      );

      return (
        <Grid item xs={12} sm={6} md={4} key={emp._id}>
          <Card elevation={3}>
            <CardContent>
              <Paper elevation={1} sx={{ p: 2, mb: 2, textAlign: 'center' }}>
                <Avatar
                  src={`http://localhost:5000/uploads/${emp.profileImage}`}
                  sx={{ width: 100, height: 100, mx: 'auto' }}
                />
              </Paper>
              <Typography variant="h6">{emp.name}</Typography>
              <Typography color="textSecondary">{emp.email}</Typography>
              <Typography variant="body2" sx={{color: '#1976d2'}}>{emp.position}</Typography>

              <Box mt={2}>
                <Typography variant="subtitle2">Assigned Tasks:</Typography>
                {employeeTasks.length > 0 ? (
                  employeeTasks.map((task) => (
                    <Typography variant="body2" key={task._id}>
                      • {task.title}
                    </Typography>
                  ))
                ) : (
                  <Typography variant="body2" color="textSecondary">
                    No tasks assigned
                  </Typography>
                )}
              </Box>

              <Box display="flex" justifyContent="space-between" mt={2}>
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => handleOpen(emp)}
                >
                  Edit
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={() => handleDelete(emp._id)}
                >
                  Delete
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      );
    })}
</Grid>
      )}

      <Dialog open={open} onClose={handleClose} fullWidth>
        <DialogTitle>Edit Employee</DialogTitle>
        <DialogContent>
          <Box display="flex" justifyContent="center" mb={2}>
            <Avatar
              src={preview || `http://localhost:5000/uploads/${selectedEmployee?.profileImage}`}
              sx={{ width: 100, height: 100 }}
            />
          </Box>
          <Button variant="contained" component="label" sx={{ mb: 2 }}>
            Change Profile Image
            <input type="file" accept="image/*" hidden onChange={handleEditImageChange} />
          </Button>
          <TextField
            margin="normal"
            label="Name"
            name="name"
            fullWidth
            value={selectedEmployee?.name || ''}
            onChange={handleChange}
          />
          <TextField
            margin="normal"
            label="Email"
            name="email"
            fullWidth
            value={selectedEmployee?.email || ''}
            onChange={handleChange}
          />
          <Autocomplete
  fullWidth
  options={roles}
  value={selectedEmployee?.position || ''}  
  onChange={(event, newValue) => {
    setSelectedEmployee({ ...selectedEmployee, position: newValue || '' });  // Make sure to update correctly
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

        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdate}>
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ViewEmployees;
