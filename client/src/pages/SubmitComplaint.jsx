import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Box, TextField, Button, Typography, Paper, Alert } from '@mui/material';
import Navbar from '../components/Navbar';

export default function SubmitComplaint() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', address: '', city: '', state: '', pincode: '', description: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await API.post('/complaints/submit', form);
      setSuccess(true);
      setTimeout(() => navigate('/my-complaints'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.msg || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <Box sx={{ p: 3, maxWidth: 640, mx: 'auto' }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>Submit a Complaint</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>Describe your issue and we'll assign an agent to help.</Typography>
        {success && <Alert severity="success" sx={{ mb: 2 }}>Complaint submitted successfully! Redirecting...</Alert>}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Paper elevation={0} className="card-resolve" sx={{ p: 3 }}>
          <form onSubmit={handleSubmit}>
            <TextField fullWidth name="name" label="Subject / Product name" value={form.name} onChange={handleChange} required sx={{ mb: 2 }} />
            <TextField fullWidth name="address" label="Address" value={form.address} onChange={handleChange} required sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <TextField fullWidth name="city" label="City" value={form.city} onChange={handleChange} required />
              <TextField fullWidth name="state" label="State" value={form.state} onChange={handleChange} required />
            </Box>
            <TextField fullWidth name="pincode" label="Pincode" value={form.pincode} onChange={handleChange} required sx={{ mb: 2 }} />
            <TextField fullWidth name="description" label="Description of the issue" multiline rows={4} value={form.description} onChange={handleChange} required sx={{ mb: 3 }} />
            <Button type="submit" variant="contained" className="btn-resolve" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Complaint'}
            </Button>
          </form>
        </Paper>
      </Box>
    </>
  );
}
