import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Paper, Alert } from '@mui/material';
import API from '../../api/api';

export default function UpdatePassword() {
  const [form, setForm] = useState({ oldPassword: '', newPassword: '' });
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      await API.post('/users/update-password', form);
      setMsg('Password updated successfully!');
    } catch (error) {
      setErr(error.response?.data?.message || 'Update failed');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Paper elevation={4} sx={{ p: 4, width: 400 }}>
        <Typography variant="h6" mb={2} align="center">Update Password</Typography>
        {msg && <Alert severity="success" sx={{ mb: 2 }}>{msg}</Alert>}
        {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}
        <form onSubmit={handleSubmit}>
          <TextField label="Old Password" name="oldPassword" type="password" fullWidth margin="normal" onChange={handleChange} required />
          <TextField label="New Password" name="newPassword" type="password" fullWidth margin="normal" onChange={handleChange} required />
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>Update</Button>
        </form>
      </Paper>
    </Box>
  );
}