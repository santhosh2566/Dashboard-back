import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Grid, Box, CircularProgress } from '@mui/material';
import { People } from '@mui/icons-material';
import axios from 'axios';

const EmployeeDashboard = () => {
  const [employeeCount, setEmployeeCount] = useState(null);

  // Replace this with your real API call
  useEffect(() => {
    const fetchEmployeeCount = async () => {
      try {
         const res = await axios.get('http://localhost:5000/api/CountEmployee');
         console.log("conunt is ", res.data)
        setEmployeeCount(res.data.count);
      } catch (err) {
        console.error('Error fetching employee count:', err);
      }
    };

    fetchEmployeeCount();
  }, []);

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Employee Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ display: 'flex', alignItems: 'center', p: 2, boxShadow: 3 }}>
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
      </Grid>
    </Box>
  );
};

export default EmployeeDashboard;
