import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Alert, MenuItem, Stack
} from '@mui/material';
import API from '../../api/api';

export default function AddStoreDialog({ open, onClose, onSuccess }) {
  const [form, setForm] = useState({ name: '', email: '', address: '', ownerId: '' });
  const [owners, setOwners] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      API.get('/users/list', { params: { role: 'owner' } })
        .then(res => setOwners(res.data))
        .catch(() => setOwners([]));
    }
  }, [open]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      await API.post('/stores/add', form);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add store');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Add New Store</DialogTitle>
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
            <TextField
              select
              label="Owner"
              name="ownerId"
              value={form.ownerId}
              onChange={handleChange}
              fullWidth
              required
            >
              {owners.map(owner => (
                <MenuItem key={owner.id} value={owner.id}>
                  {owner.name} ({owner.email})
                </MenuItem>
              ))}
            </TextField>
          </Stack>
          <DialogActions sx={{ mt: 3 }}>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="contained">Add Store</Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
}
