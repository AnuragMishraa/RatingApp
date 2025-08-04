import React from 'react';
import { Box, Paper, Typography, Button, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function UserDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <Box sx={{ minHeight: '100vh', px: 4, py: 5 }}>
      <Paper
        elevation={3}
        sx={{
          p: 3,
          mb: 4,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderRadius: 2,
        }}
      >
        <Typography variant="h5" fontWeight={600}>
          Welcome, {user?.name}
        </Typography>
        <Button variant="outlined" color="error" onClick={handleLogout}>
          Logout
        </Button>
      </Paper>

      <Paper sx={{ p: 4, borderRadius: 2 }} elevation={1}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button
            variant="contained"
            size="large"
            sx={{ minWidth: 180 }}
            onClick={() => navigate('/stores')}
          >
            Browse Stores
          </Button>
          <Button
            variant="outlined"
            size="large"
            sx={{ minWidth: 180 }}
            onClick={() => navigate('/update-password')}
          >
            Update Password
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
