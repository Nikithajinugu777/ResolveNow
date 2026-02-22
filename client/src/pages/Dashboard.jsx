import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Box, Typography, Button, Card, CardContent, Grid } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import ListAltIcon from '@mui/icons-material/ListAlt';
import Navbar from '../components/Navbar';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>Welcome, {user?.name}</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>Manage your complaints and track their status</Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4}>
            <Card className="card-resolve" sx={{ height: '100%' }}>
              <CardContent>
                <AddCircleIcon sx={{ fontSize: 48, color: '#0d6efd', mb: 1 }} />
                <Typography variant="h6" fontWeight={600}>Submit Complaint</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Register a new issue with details and address</Typography>
                <Button component={Link} to="/submit-complaint" variant="contained" className="btn-resolve">Submit New</Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card className="card-resolve" sx={{ height: '100%' }}>
              <CardContent>
                <ListAltIcon sx={{ fontSize: 48, color: '#198754', mb: 1 }} />
                <Typography variant="h6" fontWeight={600}>My Complaints</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>View and track all your submitted complaints</Typography>
                <Button component={Link} to="/my-complaints" variant="contained" sx={{ bgcolor: '#198754' }}>View All</Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
