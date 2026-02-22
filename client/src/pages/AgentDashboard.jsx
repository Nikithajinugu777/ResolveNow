import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Box, Typography, Card, CardContent, Button, Chip, MenuItem, TextField, Alert } from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import Navbar from '../components/Navbar';

const STATUS_OPTIONS = ['Pending', 'Assigned', 'Resolved', 'Closed'];

export default function AgentDashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchComplaints = async () => {
    try {
      const { data } = await API.get(`/complaints/agent/${user?.id}`);
      setComplaints(data);
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [user?.id]);

  const updateStatus = async (complaintId, status) => {
    try {
      await API.put(`/complaints/update/${complaintId}`, { status, agentId: user?.id });
      fetchComplaints();
    } catch (err) {
      setError(err.response?.data?.msg || 'Update failed');
    }
  };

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
      <Box sx={{ p: 3, maxWidth: 1000, mx: 'auto' }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>Agent Dashboard</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>Complaints assigned to you — update status and chat with customers</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
        {loading ? (
          <Typography>Loading...</Typography>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {complaints.map((c) => (
              <Card key={c._id} className="card-resolve">
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="h6">{c.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Customer: {c.userId?.name} ({c.userId?.email})
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 0.5 }}>{c.address}, {c.city}, {c.state}</Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>{c.description}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                      <Chip label={c.status} className={statusClass(c.status)} size="small" />
                      <TextField
                        select
                        size="small"
                        label="Status"
                        value={c.status}
                        sx={{ minWidth: 120 }}
                        onChange={(e) => updateStatus(c._id, e.target.value)}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                        ))}
                      </TextField>
                      <Button component={Link} to={`/chat/${c._id}`} size="small" startIcon={<ChatIcon />}>Chat</Button>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
            {complaints.length === 0 && <Typography color="text.secondary">No complaints assigned to you yet.</Typography>}
          </Box>
        )}
      </Box>
    </>
  );
}
