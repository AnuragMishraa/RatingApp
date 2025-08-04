import { useEffect, useState } from 'react';
import {
  Box, Typography, Paper, Rating, IconButton, Stack
} from '@mui/material';
import API from '../../api/api';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';
import NoData from '../NoData/Nodata';
import SortableTable from '../Reusable/SortableTable';

export default function OwnerDashboard() {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [averages, setAverages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/owner/dashboard').then(res => {
      setStores(res.data.stores);
      setRatings(res.data.ratings);
      setAverages(res.data.averages);
    });
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  // Merge average rating into each store row for direct access
  const storesWithRatings = stores.map(store => {
    const avgObj = averages.find(a => a.storeId === store.id);
    return {
      ...store,
      averageRating: avgObj ? Number(avgObj.average).toFixed(2) : '0.00',
    };
  });

  // Prepare ratings table data with store name and user info flattened
  const ratingsTableData = ratings.map(rating => ({
    id: rating.id,
    store: stores.find(s => s.id === rating.storeId)?.name || 'N/A',
    userName: rating.User?.name || 'N/A',
    userEmail: rating.User?.email || 'N/A',
    value: rating.value,
  }));

  return (
    <Box sx={{ minHeight: '100vh', p: 4 }}>
      <Paper
        elevation={3}
        sx={{ p: 3, mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Typography variant="h5">Owner Dashboard</Typography>
        <IconButton onClick={handleLogout} color="error">
          <LogoutIcon />
        </IconButton>
      </Paper>

      <Stack spacing={4}>
        <Box>
          <Typography variant="h6" gutterBottom>Your Stores</Typography>
          {stores.length === 0 ? (
            <NoData text="No stores found." />
          ) : (
            <SortableTable
              columns={[
                { field: 'name', label: 'Store Name' },
                { field: 'address', label: 'Address' },
                {
                  field: 'averageRating',
                  label: 'Average Rating',
                  render: (val) => (
                    <Box display="flex" alignItems="center">
                      <Rating value={parseFloat(val)} precision={0.1} readOnly />
                      <Typography variant="caption" sx={{ ml: 1 }}>{val}</Typography>
                    </Box>
                  )
                },
              ]}
              rows={storesWithRatings}
              rowKey="id"
            />
          )}
        </Box>

        <Box>
          <Typography variant="h6" gutterBottom>Users Who Rated Your Stores</Typography>
          {ratings.length === 0 ? (
            <NoData text="No users found." />
          ) : (
            <SortableTable
              columns={[
                { field: 'store', label: 'Store' },
                { field: 'userName', label: 'User Name' },
                { field: 'userEmail', label: 'User Email' },
                { field: 'value', label: 'Rating' },
              ]}
              rows={ratingsTableData}
              rowKey="id"
            />
          )}
        </Box>
      </Stack>
    </Box>
  );
}
