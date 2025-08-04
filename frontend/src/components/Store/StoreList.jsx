import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Rating, IconButton } from '@mui/material';
import API from '../../api/api';
import StoreRating from './StoreRating';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';
import SortableTable from '../Reusable/SortableTable';

export default function StoreList() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState({ name: '', address: '' });
  const [selectedStore, setSelectedStore] = useState(null);
  const navigate = useNavigate();

  const fetchStores = async () => {
    const params = {};
    if (search.name) params.name = search.name;
    if (search.address) params.address = search.address;
    const res = await API.get('/stores/list', { params });
    setStores(res.data);
  };

  useEffect(() => { fetchStores(); }, []); // eslint-disable-line

  const handleSearch = e => {
    setSearch({ ...search, [e.target.name]: e.target.value });
  };

  const handleSearchSubmit = e => {
    e.preventDefault();
    fetchStores();
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <Box sx={{ minHeight: '100vh', p: 4 }}>
      <Paper sx={{ p: 3, mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h5">Stores</Typography>
        <IconButton onClick={handleLogout}><LogoutIcon /></IconButton>
      </Paper>
      <Paper sx={{ p: 2, mb: 2 }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: 16 }}>
          <TextField label="Search by Name" name="name" value={search.name} onChange={handleSearch} />
          <TextField label="Search by Address" name="address" value={search.address} onChange={handleSearch} />
          <Button type="submit" variant="contained">Search</Button>
        </form>
      </Paper>
      <SortableTable
        columns={[
          { field: 'name', label: 'Store Name' },
          { field: 'address', label: 'Address' },
          {
            field: 'averageRating',
            label: 'Overall Rating',
            render: (val) => (
              <Box display="flex" alignItems="center">
                <Rating value={Number(val || 0)} precision={0.1} readOnly />
                <Typography variant="caption" sx={{ ml: 1 }}>
                  {Number(val || 0).toFixed(2)}
                </Typography>
              </Box>
            )
          }
        ]}
        rows={stores}
        rowKey="id"
      >
        {(row) => (
          <Button variant="outlined" onClick={() => setSelectedStore(row)}>Rate</Button>
        )}
      </SortableTable>
      {selectedStore && (
        <StoreRating store={selectedStore} onClose={() => setSelectedStore(null)} />
      )}
    </Box>
  );
}