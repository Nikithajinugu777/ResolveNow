import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Box, TextField, Button, Typography, Paper, Alert, MenuItem, Container, Grid } from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import Navbar from '../components/Navbar';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', userType: 'customer' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await API.post('/auth/register', form);
      const { data } = await API.post('/auth/login', { email: form.email, password: form.password });
      login(data.user, data.token);
      if (data.user.userType === 'admin') navigate('/admin');
      else if (data.user.userType === 'agent') navigate('/agent');
      else navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <Box sx={{ minHeight: 'calc(100vh - 64px)', background: 'linear-gradient(135deg, #f8f9fc 0%, #e8edf8 100%)', display: 'flex', alignItems: 'center', py: 4 }}>
        <Container maxWidth="sm">
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 60, height: 60, bgcolor: '#0d6efd', borderRadius: '12px', mb: 2 }}>
                  <PersonAddIcon sx={{ fontSize: 32, color: 'white' }} />
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#1a1d29', mb: 1 }}>Create Account</Typography>
                <Typography variant="body1" sx={{ color: '#666' }}>Join ResolveNow and manage your complaints efficiently</Typography>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Paper elevation={0} className="card-resolve" sx={{ p: 4 }}>
                {error && <Alert severity="error" sx={{ mb: 2, borderRadius: '10px' }}>{error}</Alert>}
                <form onSubmit={handleSubmit}>
                  <TextField 
                    fullWidth 
                    name="name" 
                    label="Full Name" 
                    value={form.name} 
                    onChange={handleChange} 
                    required 
                    sx={{ mb: 2.5 }}
                    variant="outlined"
                    InputLabelProps={{ sx: { fontWeight: 600 } }}
                  />
                  <TextField 
                    fullWidth 
                    name="email" 
                    label="Email Address" 
                    type="email" 
                    value={form.email} 
                    onChange={handleChange} 
                    required 
                    sx={{ mb: 2.5 }}
                    variant="outlined"
                    InputLabelProps={{ sx: { fontWeight: 600 } }}
                  />
                  <TextField 
                    fullWidth 
                    name="phone" 
                    label="Phone Number" 
                    value={form.phone} 
                    onChange={handleChange} 
                    required 
                    sx={{ mb: 2.5 }}
                    variant="outlined"
                    InputLabelProps={{ sx: { fontWeight: 600 } }}
                  />
                  <TextField 
                    fullWidth 
                    name="password" 
                    label="Password" 
                    type="password" 
                    value={form.password} 
                    onChange={handleChange} 
                    required 
                    sx={{ mb: 2.5 }}
                    variant="outlined"
                    InputLabelProps={{ sx: { fontWeight: 600 } }}
                  />
                  <TextField 
                    fullWidth 
                    name="userType" 
                    select 
                    label="Register As" 
                    value={form.userType} 
                    onChange={handleChange} 
                    sx={{ mb: 3 }}
                    variant="outlined"
                    InputLabelProps={{ sx: { fontWeight: 600 } }}
                  >
                    <MenuItem value="customer">Customer</MenuItem>
                    <MenuItem value="agent">Support Agent</MenuItem>
                    <MenuItem value="admin">Administrator</MenuItem>
                  </TextField>
                  <Button 
                    type="submit" 
                    fullWidth 
                    variant="contained" 
                    size="large" 
                    className="btn-resolve" 
                    disabled={loading}
                    sx={{ py: 1.2, fontSize: '1rem' }}
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </form>
                <Box sx={{ mt: 3, textAlign: 'center', pt: 2, borderTop: '1px solid #e0e0e0' }}>
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    Already have an account? {' '}
                    <Link to="/login" style={{ color: '#0d6efd', fontWeight: 700, textDecoration: 'none' }}>
                      Sign in here
                    </Link>
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
