import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Button
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

const Header = () => {
  const navigate = useNavigate();

  const [employeeAnchorEl, setEmployeeAnchorEl] = useState(null);
  const [projectAnchorEl, setProjectAnchorEl] = useState(null);
  const [taskAnchotEl, setTaskAnchorEl] = useState(null);

  const handleEmployeeMenuOpen = (event) => setEmployeeAnchorEl(event.currentTarget);
  const handleEmployeeMenuClose = () => setEmployeeAnchorEl(null);

  const handleProjectMenuOpen = (event) => setProjectAnchorEl(event.currentTarget);
  const handleProjectMenuClose = () => setProjectAnchorEl(null);

  const handleTaskMenuOpen = (event) => setTaskAnchorEl(event.currentTarget);
  const handleTaskMenuClose = () => setTaskAnchorEl(null);

  // Employee Handlers
  const handleAddEmployee = () => {
    navigate('/add-employee');
    handleEmployeeMenuClose();
  };

  const handleViewEmployee = () => {
    navigate('/view-employee');
    handleEmployeeMenuClose();
  };

  // Project Handlers
  const handleAddProject = () => {
    navigate('/add-project');
    handleProjectMenuClose();
  };

  const handleViewProject = () => {
    navigate('/view-project');
    handleProjectMenuClose();
  };

  const handleAddTask = () => {
    navigate('/add-task');
    handleTaskMenuClose();
  };

  const handleViewTask = () => {
    navigate('/view-task');
    handleTaskMenuClose();
  };

  const goHome = () => navigate('/');

  return (
    <AppBar position="static" color="primary">
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        {/* Home Icon */}
        <IconButton edge="start" color="inherit" onClick={goHome}>
          <HomeIcon />
        </IconButton>

        {/* Title */}
        <Typography variant="h6" color="inherit">
          Placeholder*
        </Typography>

        {/* Dropdown Menus */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* Employee Menu */}
          <Button
            color="inherit"
            onMouseEnter={handleEmployeeMenuOpen}
            onClick={handleEmployeeMenuOpen}
            endIcon={<ArrowDropDownIcon />}
          >
            Employees
          </Button>
          <Menu
            anchorEl={employeeAnchorEl}
            open={Boolean(employeeAnchorEl)}
            onClose={handleEmployeeMenuClose}
            MenuListProps={{ onMouseLeave: handleEmployeeMenuClose }}
          >
            <MenuItem onClick={handleAddEmployee}>Add Employee</MenuItem>
            <MenuItem onClick={handleViewEmployee}>View Employee</MenuItem>
          </Menu>

          {/* Project Menu */}
          <Button
            color="inherit"
            onMouseEnter={handleProjectMenuOpen}
            onClick={handleProjectMenuOpen}
            endIcon={<ArrowDropDownIcon />}
          >
            Projects
          </Button>
          <Menu
            anchorEl={projectAnchorEl}
            open={Boolean(projectAnchorEl)}
            onClose={handleProjectMenuClose}
            MenuListProps={{ onMouseLeave: handleProjectMenuClose }}
          >
            <MenuItem onClick={handleAddProject}>Add Project</MenuItem>
            <MenuItem onClick={handleViewProject}>View Project</MenuItem>
          </Menu>

          <Button
            color="inherit"
            onMouseEnter={handleTaskMenuOpen}
            onClick={handleTaskMenuOpen}
            endIcon={<ArrowDropDownIcon />}
          >
            Tasks
          </Button>
          <Menu
            anchorEl={taskAnchotEl}
            open={Boolean(taskAnchotEl)}
            onClose={handleTaskMenuClose}
            MenuListProps={{ onMouseLeave: handleTaskMenuClose }}
          >
            <MenuItem onClick={handleAddTask}>Add Task</MenuItem>
            <MenuItem onClick={handleViewTask}>View Task</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
