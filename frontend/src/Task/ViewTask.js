// ViewTask.js
import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import {
  Container,
  Grid,
  Box,
  Card,
  Autocomplete,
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

const ViewTask = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [updatedImage, setUpdatedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [projects, setProjects] = useState([]);


  const fetchTasks = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/GetTasks');
      const data = await res.json();
      console.log('Fetched tasks:', data);  // Log the fetched tasks
      if (Array.isArray(data)) {
        setTasks(data);
        setFilteredTasks(data);
      } else {
        console.error('Fetched data is not an array:', data);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const fetchEmployees = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/GetEmployee');
      const data = await res.json();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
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

  const fetchProjects = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/GetProjects');
      const data = await res.json();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchEmployees();
    fetchProjects()
  }, []);

  useEffect(() => {
    const results = tasks.filter((task) =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredTasks(results);
  }, [searchTerm, tasks]);

  const handleOpen = (task) => {
    setSelectedTask(task);
    const firstImage = task.referenceImages?.[0];
    if (firstImage) {
      setPreview(`http://localhost:5000/uploads/${firstImage}`);
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedTask(null);
    setPreview(null);
    setUpdatedImage(null);
  };

  const handleChange = (e) => {
    setSelectedTask({
      ...selectedTask,
      [e.target.name]: e.target.value,
    });
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`;
  };

  
  

  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append('title', selectedTask.title);
    formData.append('description', selectedTask.description);
    formData.append('eta', selectedTask.eta);
    formData.append('assignedTo', selectedTask.assignedTo);
    if (updatedImage) formData.append('referenceImages', updatedImage);

    try {
      const res = await fetch(`http://localhost:5000/api/UpdateTask/${selectedTask._id}`, {
        method: 'PUT',
        body: formData,
      });

      const result = await res.json();

      if (res.ok) {
        setTasks((prev) => prev.map((t) => (t._id === result._id ? result : t)));
        handleClose();
        Swal.fire('Success', 'Task updated successfully!', 'success');
      } else {
        Swal.fire('Error', result.error || 'Failed to update task.', 'error');
      }
    } catch (error) {
      console.error('Update error:', error);
      Swal.fire('Error', 'Server error.', 'error');
    }
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This will delete the task permanently!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`http://localhost:5000/api/DeleteTask/${id}`, {
            method: 'DELETE',
          });

          if (res.ok) {
            setTasks((prev) => prev.filter((t) => t._id !== id));
            Swal.fire('Deleted!', 'Task has been deleted.', 'success');
          } else {
            const data = await res.json();
            Swal.fire('Error', data.error || 'Delete failed.', 'error');
          }
        } catch (err) {
          console.error('Delete error:', err);
          Swal.fire('Error', 'Server error.', 'error');
        }
      }
    });
  };

  const getProjectTitle = (projectId) => {
    const project = projects.find((proj) => proj._id === projectId);
    return project ? project.title : 'Unknown Project';
  };
  

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h5" gutterBottom>
        Tasks Directory
      </Typography>

      <Autocomplete
  options={tasks}
  getOptionLabel={(option) => option.title}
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
      placeholder="Search Tasks..."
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
  {Array.isArray(filteredTasks) && filteredTasks.length > 0 ? (
    filteredTasks.map((task) => (
      <Grid item xs={12} sm={6} md={4} key={task._id}>
        <Card elevation={3} sx={{
          maxHeight: '400px', // Set max height
          overflow: 'auto', // Allow content overflow with a scrollbar if necessary
          display: 'flex',
          flexDirection: 'column', // Allow the card to expand vertically
        }}>
          <CardContent sx={{ flex: 1 }}>
            <Paper elevation={1} sx={{ p: 2, mb: 2, textAlign: 'center' }}>
              <Avatar
                src={`http://localhost:5000/uploads/${task.referenceImages?.[0]}`}
                sx={{ width: 100, height: 100, mx: 'auto', mb: 1 }}
              />
            </Paper>

            <Typography variant="h6" textAlign="center">{task.title}</Typography>
            <Typography color="textSecondary" textAlign="center">{task.description}</Typography>
            <Typography variant="body2" textAlign="center">
              ETA: {formatDate(task.eta)}
            </Typography>

            <Typography variant="body2" textAlign="center" color="textSecondary" sx={{ mb: 1, color: '#1976d2' }}>
               {getProjectTitle(task.project)}
            </Typography>

            <Box display="flex" justifyContent="space-between" mt={2}>
              <Button variant="contained" size="small" onClick={() => handleOpen(task)}>
                Edit
              </Button>
              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={() => handleDelete(task._id)}
              >
                Delete
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    ))
  ) : (
    <Typography variant="body1" color="textSecondary" textAlign="center">
      No tasks found.
    </Typography>
  )}
</Grid>
)}

      {/* Dialog for Editing Task */}
      <Dialog open={open} onClose={handleClose} fullWidth>
        <DialogTitle>Edit Task</DialogTitle>
        <DialogContent>
          <Box display="flex" justifyContent="center" mb={2}>
            <Avatar
              src={preview || `http://localhost:5000/uploads/${selectedTask?.referenceImages?.[0]}`}
              sx={{ width: 100, height: 100 }}
            />
          </Box>
          <Button variant="contained" component="label" sx={{ mb: 2 }}>
            Change Reference Image
            <input type="file" accept="image/*" hidden onChange={handleEditImageChange} />
          </Button>
          <TextField
            margin="normal"
            label="Title"
            name="title"
            fullWidth
            value={selectedTask?.title || ''}
            onChange={handleChange}
          />
          <TextField
            margin="normal"
            label="Description"
            name="description"
            fullWidth
            value={selectedTask?.description || ''}
            onChange={handleChange}
          />
          <TextField
            margin="normal"
            label="ETA"
            name="eta"
            type="date"
            InputLabelProps={{ shrink: true }}
            fullWidth
            value={selectedTask?.eta?.split('T')[0] || ''}
            onChange={handleChange}
          />

          <Autocomplete
            value={employees.find((emp) => emp._id === selectedTask?.assignedTo) || null}
            onChange={(event, newValue) => {
              setSelectedTask({
                ...selectedTask,
                assignedTo: newValue ? newValue._id : '',
              });
            }}
            options={employees}
            getOptionLabel={(option) => option.name}
            isOptionEqualToValue={(option, value) => option._id === value._id}
            renderInput={(params) => (
              <TextField {...params} label="Assign Employee" fullWidth margin="normal" />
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

export default ViewTask;