import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Box, TextField, Button, Typography, Paper, Alert, Container, Grid } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import Navbar from '../components/Navbar';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await API.post('/auth/login', { email, password });
      login(data.user, data.token);
      if (data.user.userType === 'admin') navigate('/admin');
      else if (data.user.userType === 'agent') navigate('/agent');
      else navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed');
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
                  <LoginIcon sx={{ fontSize: 32, color: 'white' }} />
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#1a1d29', mb: 1 }}>Welcome Back</Typography>
                <Typography variant="body1" sx={{ color: '#666' }}>Sign in to your ResolveNow account</Typography>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Paper elevation={0} className="card-resolve" sx={{ p: 4 }}>
                {error && <Alert severity="error" sx={{ mb: 2, borderRadius: '10px' }}>{error}</Alert>}
                <form onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    sx={{ mb: 2.5 }}
                    variant="outlined"
                    InputLabelProps={{ sx: { fontWeight: 600 } }}
                  />
                  <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    sx={{ mb: 3 }}
                    variant="outlined"
                    InputLabelProps={{ sx: { fontWeight: 600 } }}
                  />
                  <Button 
                    type="submit" 
                    fullWidth 
                    variant="contained" 
                    size="large" 
                    className="btn-resolve" 
                    disabled={loading}
                    sx={{ py: 1.2, fontSize: '1rem' }}
                  >
                    {loading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </form>
                <Box sx={{ mt: 3, textAlign: 'center', pt: 2, borderTop: '1px solid #e0e0e0' }}>
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    Don't have an account? {' '}
                    <Link to="/register" style={{ color: '#0d6efd', fontWeight: 700, textDecoration: 'none' }}>
                      Create one now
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
