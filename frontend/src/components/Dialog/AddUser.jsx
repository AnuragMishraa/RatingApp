import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Alert, Select, InputLabel, MenuItem, FormControl, Stack
} from '@mui/material';
import API from '../../api/api';

export default function AddUserDialog({ open, onClose, onSuccess }) {
  const [form, setForm] = useState({ name: '', email: '', address: '', role: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      await API.post('/users/add', form);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add user');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Add User</DialogTitle>
      <DialogContent>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <form onSubmit={handleSubmit}>
          <Stack spacing={2} sx={{ mt: 2 }}>
            <TextField
              label="Name"
              name="name"
              fullWidth
              onChange={handleChange}
              required
            />
            <TextField
              label="Email"
              name="email"
              fullWidth
              onChange={handleChange}
              required
            />
            <TextField
              label="Address"
              name="address"
              fullWidth
              onChange={handleChange}
              required
            />
            <FormControl fullWidth required>
              <InputLabel id="role-label">Role</InputLabel>
              <Select
                labelId="role-label"
                name="role"
                value={form.role}
                onChange={handleChange}
                label="Role"
              >
                <MenuItem value="admin">Admin</MenuItem>
                <MenuItem value="user">User</MenuItem>
                <MenuItem value="owner">Owner</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              onChange={handleChange}
              required
              helperText="8–16 characters, incl. uppercase & special character"
            />
          </Stack>
          <DialogActions sx={{ mt: 3 }}>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="contained">Add User</Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
}
