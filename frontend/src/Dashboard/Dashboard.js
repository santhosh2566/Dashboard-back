import React, { useEffect, useState } from 'react';
import {
  Card,
  CardContent,Link,
  Typography,
  Grid,
  Box,
  CircularProgress
} from '@mui/material';
import { People, Work } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import TaskAltIcon from '@mui/icons-material/TaskAlt';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import BlockIcon from '@mui/icons-material/Block';

const Dashboard = () => {
  const [employeeCount, setEmployeeCount] = useState(null);
  const navigate = useNavigate()
  const [projectCount, setProjectCount] = useState(null);
  const [taskCount, setTaskCount] = useState(null);
  const [statusCounts, setStatusCounts] = useState(null);



  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [employeeRes, projectRes, taskRes, statusRes] = await Promise.all([
          axios.get('http://localhost:5000/api/CountEmployee'),
          axios.get('http://localhost:5000/api/CountProject'),
          axios.get('http://localhost:5000/api/CountTask'),
          axios.get('http://localhost:5000/api/StatusCount')
        ]);

        console.log("Employee count:", employeeRes.data);
        console.log("Project count:", projectRes.data);

        setEmployeeCount(employeeRes.data.count);
        setProjectCount(projectRes.data.count);
        setTaskCount(taskRes.data.count)
        setStatusCounts(statusRes.data)
      } catch (err) {
        console.error('Error fetching counts:', err);
      }
    };

    fetchCounts();
  }, []);

  return (
    <>
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Dashboard Overview
      </Typography>
      <Grid container spacing={3} >
        {/* Employee Count Card */}
        <Grid item xs={12} sm={6} md={4} >
          <Card sx={{ display: 'flex', alignItems: 'center', p: 2, boxShadow: 3, cursor:'pointer' }} onClick = {() => navigate('/view-employee')}>
            <People sx={{ fontSize: 50, color: 'primary.main', mr: 2 }} />
            <CardContent>
              <Typography variant="h6">Total Employees</Typography>
              {employeeCount === null ? (
                <CircularProgress size={24} />
              ) : (
                <Typography variant="h4">{employeeCount}</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Project Count Card */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ display: 'flex', alignItems: 'center', p: 2, boxShadow: 3, cursor:'pointer' }} onClick = {() => navigate('/view-project')}>
            <Work sx={{ fontSize: 50, color: 'secondary.main', mr: 2 }} />
            <CardContent>
              <Typography variant="h6">Total Projects</Typography>
              {projectCount === null ? (
                <CircularProgress size={24} />
              ) : (
                <Typography variant="h4">{projectCount}</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {statusCounts && (
  <>
    <Grid item xs={12} sm={6} md={4}>
      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, boxShadow: 3 ,cursor:'pointer'}}
       onClick = {() => navigate('/view-project', {state : {status: 'Not Started'}})}>
        <BlockIcon sx={{ fontSize: 50, color: 'secondary.main', mr: 2 }} />
        <CardContent>
          <Typography variant="h6">Not Started</Typography>
          <Typography variant="h4">{statusCounts["Not Started"] || 0}</Typography>
        </CardContent>
      </Card>
    </Grid>
    <Grid item xs={12} sm={6} md={4} onClick={() => navigate('/view-project', { state: { status: 'In Progress' } })}>
      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, boxShadow: 3 , cursor:'pointer'}}>
      <AutorenewIcon sx={{ fontSize: 50, color: 'secondary.main', mr: 2 }} />
        <CardContent>
          <Typography variant="h6">In Progress</Typography>
          <Typography variant="h4">{statusCounts["In Progress"] || 0}</Typography>
        </CardContent>
      </Card>
    </Grid>
    <Grid item xs={12} sm={6} md={4} onClick={() => navigate('/view-project', { state: { status: 'Completed' } })}>
      <Card sx={{ display: 'flex', alignItems: 'center', p: 2, boxShadow: 3 , cursor:'pointer'}}>
      <CheckCircleIcon sx={{ fontSize: 50, color: 'secondary.main', mr: 2 }} />
        <CardContent>
          <Typography variant="h6">Completed</Typography>
          <Typography variant="h4">{statusCounts["Completed"] || 0}</Typography>
        </CardContent>
      </Card>
    </Grid>
  </>
)}


        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ display: 'flex', alignItems: 'center', p: 2, boxShadow: 3, cursor:'pointer' }} onClick = {() => navigate('/view-task')}>
            <TaskAltIcon sx={{ fontSize: 50, color: 'green', mr: 2 }} />
            <CardContent>
              <Typography variant="h6">Total Taks</Typography>
              {taskCount === null ? (
                <CircularProgress size={24} />
              ) : (
                <Typography variant="h4">{taskCount}</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

      </Grid>
    </Box>

    <Box
  display="flex"
  justifyContent="space-between"
  alignItems="center"
  mb={3}
  p={2}
  sx={{
    backgroundColor: '#f5f5f5',
    borderRadius: 2,
    boxShadow: 2,
  }}
>
  <Box>
    <Typography variant="h6" fontWeight="bold">
      Sarathi S
    </Typography>
    <Typography variant="body2" color="textSecondary">
      <Link
        href="mailto:sarathii2011@gmail.com"
        underline="hover"
        color="inherit"
      >
        sarathii2011@gmail.com
      </Link>
    </Typography>  </Box>

 
</Box>

    </>
  );
};

export default Dashboard;
