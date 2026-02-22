import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Box, Typography, Card, CardContent, Button, Chip, MenuItem, TextField, Alert } from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import Navbar from '../components/Navbar';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [assigning, setAssigning] = useState(null);

  const fetchData = async () => {
    try {
      const [complaintsRes, agentsRes] = await Promise.all([
        API.get('/complaints/all'),
        API.get('/auth/agents'),
      ]);
      setComplaints(complaintsRes.data);
      setAgents(agentsRes.data);
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const assignAgent = async (complaintId, agentId) => {
    setAssigning(complaintId);
    try {
      await API.put(`/complaints/update/${complaintId}`, { status: 'Assigned', agentId });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.msg || 'Assign failed');
    } finally {
      setAssigning(null);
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
      <Box sx={{ p: 3, maxWidth: 1100, mx: 'auto' }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>Admin Dashboard</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>Monitor and assign complaints to agents</Typography>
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
                        By: {c.userId?.name} ({c.userId?.email})
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 0.5 }}>{c.address}, {c.city}, {c.state}</Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>{c.description}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                      <Chip label={c.status} className={statusClass(c.status)} size="small" />
                      {c.status === 'Pending' && agents.length > 0 && (
                        <TextField
                          select
                          size="small"
                          label="Assign to"
                          sx={{ minWidth: 180 }}
                          onChange={(e) => assignAgent(c._id, e.target.value)}
                          disabled={assigning === c._id}
                        >
                          {agents.map((a) => (
                            <MenuItem key={a._id} value={a._id}>{a.name}</MenuItem>
                          ))}
                        </TextField>
                      )}
                      <Button component={Link} to={`/chat/${c._id}`} size="small" startIcon={<ChatIcon />}>Chat</Button>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
            {complaints.length === 0 && <Typography color="text.secondary">No complaints yet.</Typography>}
          </Box>
        )}
      </Box>
    </>
  );
}
