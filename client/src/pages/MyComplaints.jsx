import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Box, Typography, Card, CardContent, Button, Chip, Alert } from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import Navbar from '../components/Navbar';

export default function MyComplaints() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const { data } = await API.get(`/complaints/user/${user?.id}`);
        setComplaints(data);
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to load complaints');
      } finally {
        setLoading(false);
      }
    })();
  }, [user?.id]);

  const statusClass = (s) => {
    const v = (s || '').toLowerCase();
    if (v === 'pending') return 'status-pending';
    if (v === 'assigned') return 'status-assigned';
    if (v === 'resolved') return 'status-resolved';
    if (v === 'closed') return 'status-closed';
    return 'status-pending';
  };

  return (
    <>
      <Navbar />
      <Box sx={{ p: 3, maxWidth: 900, mx: 'auto' }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>My Complaints</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>Track status and chat with your assigned agent</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {loading ? (
          <Typography>Loading...</Typography>
        ) : complaints.length === 0 ? (
          <Typography color="text.secondary">No complaints yet. <Link to="/submit-complaint">Submit one</Link>.</Typography>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {complaints.map((c) => (
              <Card key={c._id} className="card-resolve">
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 1 }}>
                    <Box>
                      <Typography variant="h6">{c.name}</Typography>
                      <Typography variant="body2" color="text.secondary">{c.address}, {c.city}, {c.state} - {c.pincode}</Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>{c.description}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip label={c.status} className={statusClass(c.status)} size="small" />
                      <Button component={Link} to={`/chat/${c._id}`} size="small" startIcon={<ChatIcon />}>Chat</Button>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Box>
    </>
  );
}
