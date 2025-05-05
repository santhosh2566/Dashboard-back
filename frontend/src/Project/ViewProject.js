import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { useLocation } from 'react-router-dom';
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

const ViewProjects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [updatedImage, setUpdatedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const location = useLocation();
  const statusFromNav = location.state?.status || null;

  

  const processOptions = ['Not Started', 'In Progress', 'Completed'];

  const fetchProjects = async () => {
    try {
      const endpoint = statusFromNav
        ? `http://localhost:5000/api/projects-by-status?status=${statusFromNav}`
        : 'http://localhost:5000/api/GetProjects';
  
      const res = await fetch(endpoint);
      const data = await res.json();
      setProjects(data);
      setFilteredProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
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

  useEffect(() => {
    fetchProjects();
    fetchEmployees();
  }, []);

  useEffect(() => {
    const results = projects.filter((proj) =>
      proj.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProjects(results);
  }, [searchTerm, projects]);

  const handleOpen = (project) => {
    setSelectedProject({ ...project, process: project.process || 'Not Started' });
    if (project.projectImage) {
      setPreview(`http://localhost:5000/uploads/${project.projectImage}`);
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProject(null);
    setPreview(null);
    setUpdatedImage(null);
  };

  const handleChange = (e) => {
    setSelectedProject({
      ...selectedProject,
      [e.target.name]: e.target.value
    });
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`;
  };

  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append('title', selectedProject.title);
    formData.append('description', selectedProject.description);
    formData.append('startdate', selectedProject.startdate);
    formData.append('enddate', selectedProject.enddate);
    formData.append('process', selectedProject.process);
    formData.append('assignedTo', selectedProject.assignedTo?._id || '');
    if (updatedImage) formData.append('projectImage', updatedImage);

    try {
      const res = await fetch(`http://localhost:5000/api/UpdateProject/${selectedProject._id}`, {
        method: 'PUT',
        body: formData,
      });

      const result = await res.json();

      if (res.ok) {
        setProjects((prev) => prev.map((p) => (p._id === result._id ? result : p)));
        handleClose();
        Swal.fire('Success', 'Project updated successfully!', 'success');
      } else {
        Swal.fire('Error', result.error || 'Failed to update project.', 'error');
      }
    } catch (error) {
      console.error('Update error:', error);
      Swal.fire('Error', 'Server error.', 'error');
    }
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This will delete the project permanently!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`http://localhost:5000/api/DeleteProject/${id}`, {
            method: 'DELETE',
          });

          if (res.ok) {
            setProjects((prev) => prev.filter((p) => p._id !== id));
            Swal.fire('Deleted!', 'Project has been deleted.', 'success');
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

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h5" gutterBottom>
        Projects Directory
      </Typography>

      <Autocomplete
  options={projects}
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
      placeholder="Search Projects..."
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
          {filteredProjects.map((proj) => (
            <Grid item xs={12} sm={6} md={4} key={proj._id}>
              <Card elevation={3}>
                <CardContent>
                  <Paper elevation={1} sx={{ p: 2, mb: 2, textAlign: 'center' }}>
                    <Avatar
                      src={`http://localhost:5000/uploads/${proj.projectImage}`}
                      sx={{ width: 100, height: 100, mx: 'auto', mb: 1 }}
                    />
                    {proj.assignedTo?.profileImage && (
              <Box display="flex" justifyContent="center" alignItems="center" gap={1}>
                <Avatar
                  src={`http://localhost:5000/uploads/${proj.assignedTo.profileImage}`}
                  sx={{ width: 40, height: 40 }}
                />
                <Typography variant="body2" sx={{ color: 'text.primary' }}>
                  {proj.assignedTo.name} {/* Assuming the employee's name is stored in `assignedTo.name` */}
                </Typography>
              </Box>
            )}
                  </Paper>

                  <Typography
                    variant="body2"
                    sx={{
                      color:
                        proj.process === 'Completed'
                          ? 'green'
                          : proj.process === 'In Progress'
                          ? 'orange'
                          : 'gray',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1,
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        backgroundColor:
                          proj.process === 'Completed'
                            ? 'green'
                            : proj.process === 'In Progress'
                            ? 'orange'
                            : 'gray',
                      }}
                    />
                    {proj.process || 'Not Specified'}
                  </Typography>

                  <Typography variant="h6" textAlign="center">{proj.title}</Typography>
                  <Typography color="textSecondary" textAlign="center">{proj.description}</Typography>
                  <Typography variant="body2" textAlign="center">
                    {formatDate(proj.startdate)} - {formatDate(proj.enddate)}
                  </Typography>

                  <Box display="flex" justifyContent="space-between" mt={2}>
                    <Button variant="contained" size="small" onClick={() => handleOpen(proj)}>
                      Edit
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(proj._id)}
                    >
                      Delete
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Dialog for Editing Project */}
      <Dialog open={open} onClose={handleClose} fullWidth>
        <DialogTitle>Edit Project</DialogTitle>
        <DialogContent>
          <Box display="flex" justifyContent="center" mb={2}>
            <Avatar
              src={preview || `http://localhost:5000/uploads/${selectedProject?.projectImage}`}
              sx={{ width: 100, height: 100 }}
            />
          </Box>
          <Button variant="contained" component="label" sx={{ mb: 2 }}>
            Change Project Logo
            <input type="file" accept="image/*" hidden onChange={handleEditImageChange} />
          </Button>
          <TextField
            margin="normal"
            label="Title"
            name="title"
            fullWidth
            value={selectedProject?.title || ''}
            onChange={handleChange}
          />
          <TextField
            margin="normal"
            label="Description"
            name="description"
            fullWidth
            value={selectedProject?.description || ''}
            onChange={handleChange}
          />
          <TextField
            margin="normal"
            label="Start Date"
            name="startdate"
            type="date"
            InputLabelProps={{ shrink: true }}
            fullWidth
            value={selectedProject?.startdate?.split("T")[0] || ''}
            onChange={handleChange}
          />
          <TextField
            margin="normal"
            label="End Date"
            name="enddate"
            type="date"
            InputLabelProps={{ shrink: true }}
            fullWidth
            value={selectedProject?.enddate?.split("T")[0] || ''}
            onChange={handleChange}
          />

          <Autocomplete
            value={selectedProject?.assignedTo || null}
            onChange={(event, newValue) => {
              setSelectedProject({
                ...selectedProject,
                assignedTo: newValue ? newValue : null,
              });
            }}
            options={employees}
            getOptionLabel={(option) => option.name}
            isOptionEqualToValue={(option, value) => option._id === value._id}
            renderInput={(params) => (
              <TextField {...params} label="Assign Employee" fullWidth margin="normal" />
            )}
          />

          <Autocomplete
            value={selectedProject?.process || ''}
            onChange={(event, newValue) => {
              setSelectedProject({
                ...selectedProject,
                process: newValue,
              });
            }}
            options={processOptions}
            renderInput={(params) => (
              <TextField {...params} label="Project Status" margin="normal" fullWidth />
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

export default ViewProjects;
