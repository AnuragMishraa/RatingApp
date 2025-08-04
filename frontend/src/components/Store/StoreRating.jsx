import React, { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Rating, Typography, Alert } from '@mui/material';
import API from '../../api/api';

export default function StoreRating({ store, onClose }) {
  const [value, setValue] = useState(0);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    API.get(`/ratings/user/${store.id}`)
      .then(res => setValue(res.data?.value || 0))
      .catch(() => setValue(0));
  }, [store.id]);

  const handleSubmit = async () => {
    setMsg('');
    setErr('');
    try {
      await API.post('/ratings/submit', { storeId: store.id, value });
      setMsg('Rating submitted!');
      setTimeout(onClose, 1000);
    } catch (error) {
      setErr(error.response?.data?.message || 'Failed to submit rating');
    }
  };

  return (
    <Dialog open onClose={onClose}>
      <DialogTitle>Rate {store.name}</DialogTitle>
      <DialogContent>
        <Typography>How would you rate this store?</Typography>
        <Rating
          value={value}
          onChange={(_, newValue) => setValue(newValue)}
          max={5}
        />
        {msg && <Alert severity="success" sx={{ mt: 2 }}>{msg}</Alert>}
        {err && <Alert severity="error" sx={{ mt: 2 }}>{err}</Alert>}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={!value}>Submit</Button>
      </DialogActions>
    </Dialog>
  );
}