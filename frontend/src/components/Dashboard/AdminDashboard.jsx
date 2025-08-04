import { useEffect, useState } from 'react';
import { Box, Typography, Paper, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Button, MenuItem, IconButton, Stack } from '@mui/material';
import API from '../../api/api';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';
import AddUserDialog from '../Dialog/AddUser';
import AddStoreDialog from '../Dialog/AddStore';
import NoData from '../NoData/Nodata';
import SortableTable from '../Reusable/SortableTable';

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [showUserDialog, setShowUserDialog] = useState(false);
  const [showStoreDialog, setShowStoreDialog] = useState(false);
  const [userFilter, setUserFilter] = useState({ name: '', email: '', address: '', role: '' });
  const [storeFilter, setStoreFilter] = useState({ name: '', email: '', address: '' });
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/admin/dashboard').then(res => setStats(res.data));
    fetchUsers();
    fetchStores();
  }, []); // eslint-disable-line

  const fetchUsers = async () => {
    const res = await API.get('/users/list', { params: userFilter });
    setUsers(res.data);
  };

  const fetchStores = async () => {
    const res = await API.get('/stores/admin-list', { params: storeFilter });
    setStores(res.data);
  };

  const handleUserFilter = e => setUserFilter({ ...userFilter, [e.target.name]: e.target.value });
  const handleStoreFilter = e => setStoreFilter({ ...storeFilter, [e.target.name]: e.target.value });

  const handleUserFilterSubmit = e => { e.preventDefault(); fetchUsers(); };
  const handleStoreFilterSubmit = e => { e.preventDefault(); fetchStores(); };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <Box sx={{ minHeight: '100vh', p: 4 }}>
      <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" fontWeight={600}>Admin Dashboard</Typography>
        <IconButton onClick={handleLogout} color="error">
          <LogoutIcon />
        </IconButton>
      </Paper>

      <Grid container spacing={3} mb={4}>
        {[
          { label: 'Total Users', value: stats.totalUsers },
          { label: 'Total Stores', value: stats.totalStores },
          { label: 'Total Ratings', value: stats.totalRatings },
        ].map((item, idx) => (
          <Grid item xs={12} md={4} key={idx}>
            <Paper elevation={1} sx={{ p: 3, textAlign: 'center', borderRadius: 2 }}>
              <Typography variant="subtitle1">{item.label}</Typography>
              <Typography variant="h4" fontWeight={700}>{item.value || 0}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* USERS SECTION */}
      <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">Users</Typography>
          <Button variant="contained" onClick={() => setShowUserDialog(true)}>Add User</Button>
          <AddUserDialog open={showUserDialog} onClose={() => setShowUserDialog(false)} onSuccess={fetchUsers} />
        </Stack>

        <form onSubmit={handleUserFilterSubmit}>
          <Grid container spacing={2} mb={2}>
            {['name', 'email', 'address'].map(field => (
              <Grid item xs={12} sm={6} md={3} key={field}>
                <TextField
                  fullWidth
                  label={field.charAt(0).toUpperCase() + field.slice(1)}
                  name={field}
                  value={userFilter[field]}
                  onChange={handleUserFilter}
                />
              </Grid>
            ))}
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                select
                label="Role"
                name="role"
                value={userFilter.role}
                onChange={handleUserFilter}
                fullWidth
                sx={{
                  minWidth: 120, // ensures it doesn’t shrink below this
                  '& .MuiSelect-select': {
                    minHeight: '1.5em', // keeps height consistent
                  }
                }}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
                <MenuItem value="user">User</MenuItem>
                <MenuItem value="owner">Owner</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <Button type="submit" fullWidth variant="contained" sx={{ height: '100%' }}>
                Filter
              </Button>
            </Grid>
          </Grid>
        </form>

        {users.length === 0 ? <NoData text="No users found." /> : (
          <SortableTable
            columns={[
              { field: 'name', label: 'Name' },
              { field: 'email', label: 'Email' },
              { field: 'address', label: 'Address' },
              { field: 'role', label: 'Role' },
            ]}
            rows={users}
            rowKey="id"
          />
        )}
      </Paper>

      {/* STORES SECTION */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">Stores</Typography>
          <Button variant="contained" onClick={() => setShowStoreDialog(true)}>Add Store</Button>
          <AddStoreDialog open={showStoreDialog} onClose={() => setShowStoreDialog(false)} onSuccess={fetchStores} />
        </Stack>

        <form onSubmit={handleStoreFilterSubmit}>
          <Grid container spacing={2} mb={2}>
            {['name', 'email', 'address'].map(field => (
              <Grid item xs={12} sm={6} md={4} key={field}>
                <TextField
                  fullWidth
                  label={field.charAt(0).toUpperCase() + field.slice(1)}
                  name={field}
                  value={storeFilter[field]}
                  onChange={handleStoreFilter}
                />
              </Grid>
            ))}
            <Grid item xs={12} sm={6} md={2}>
              <Button type="submit" fullWidth variant="contained" sx={{ height: '100%' }}>Filter</Button>
            </Grid>
          </Grid>
        </form>
        {stores.length === 0 ? <NoData text="No stores found." /> : (
          <SortableTable
            columns={[
              { field: 'name', label: 'Name' },
              { field: 'email', label: 'Email' },
              { field: 'address', label: 'Address' },
              {
                field: 'averageRating',
                label: 'Rating',
                render: (val) => Number(val || 0).toFixed(2)
              }
            ]}
            rows={stores}
            rowKey="id"
          />
        )}
      </Paper>
    </Box>
  );
}