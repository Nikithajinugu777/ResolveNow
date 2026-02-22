import { Link } from 'react-router-dom';
import { Box, Typography, Button, Container, Paper, Grid } from '@mui/material';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import Navbar from '../components/Navbar';

export default function Landing() {
  const features = [
    { icon: <SpeedIcon sx={{ fontSize: 40, color: '#0d6efd' }} />, title: 'Quick Resolution', desc: 'Fast-track your complaints with instant agent assignment' },
    { icon: <SecurityIcon sx={{ fontSize: 40, color: '#0d6efd' }} />, title: 'Secure & Private', desc: 'Your data is protected with enterprise-grade security' },
    { icon: <TrendingUpIcon sx={{ fontSize: 40, color: '#0d6efd' }} />, title: 'Real-time Tracking', desc: 'Monitor complaint status from submission to resolution' },
  ];

  return (
    <>
      <Navbar />
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: 'calc(100vh - 64px)',
          background: 'linear-gradient(135deg, #f8f9fc 0%, #e8edf8 100%)',
          display: 'flex',
          alignItems: 'center',
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ pr: { md: 4 } }}>
                <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, color: '#1a1d29' }}>
                  Streamlined <span style={{ color: '#0d6efd' }}>Complaint Management</span>
                </Typography>
                <Typography variant="h6" sx={{ color: '#666', mb: 4, fontWeight: 400, lineHeight: 1.8 }}>
                  Submit complaints, track progress in real-time, and communicate directly with support agents. 
                  Your satisfaction is our priority.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 4 }}>
                  <Button
                    component={Link}
                    to="/register"
                    variant="contained"
                    size="large"
                    sx={{ bgcolor: '#0d6efd', fontWeight: 700, px: 3.5, py: 1.5, borderRadius: '10px' }}
                  >
                    Get Started Free
                  </Button>
                  <Button
                    component={Link}
                    to="/login"
                    variant="outlined"
                    size="large"
                    sx={{ 
                      borderColor: '#0d6efd', 
                      color: '#0d6efd', 
                      fontWeight: 700, 
                      px: 3.5, 
                      py: 1.5,
                      borderRadius: '10px',
                      '&:hover': { bgcolor: 'rgba(13, 110, 253, 0.05)' }
                    }}
                  >
                    Sign In
                  </Button>
                </Box>
                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                  {['1000+ Users', 'Instant Resolution', 'Available 24/7'].map((text, i) => (
                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CheckCircleIcon sx={{ color: '#198754', fontSize: 22 }} />
                      <Typography sx={{ color: '#333', fontWeight: 600 }}>{text}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <SupportAgentIcon sx={{ fontSize: 200, color: '#0d6efd', opacity: 0.15 }} />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" sx={{ fontWeight: 800, mb: 2, color: '#1a1d29' }}>
            Why Choose ResolveNow?
          </Typography>
          <Typography variant="h6" align="center" sx={{ color: '#666', mb: 6, fontWeight: 400 }}>
            A comprehensive solution for all your complaint management needs
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Paper 
                  elevation={0}
                  sx={{ 
                    p: 4, 
                    textAlign: 'center', 
                    borderRadius: '16px',
                    border: '1px solid #e0e0e0',
                    transition: 'all 0.3s',
                    '&:hover': {
                      boxShadow: '0 8px 24px rgba(13, 110, 253, 0.12)',
                      transform: 'translateY(-4px)'
                    }
                  }}
                >
                  <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: '#1a1d29' }}>
                    {feature.title}
                  </Typography>
                  <Typography sx={{ color: '#666', lineHeight: 1.6 }}>
                    {feature.desc}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 8, background: 'linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)', color: 'white' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
            Ready to Get Started?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, fontWeight: 400, opacity: 0.95 }}>
            Join thousands of users already using ResolveNow to manage complaints effectively.
          </Typography>
          <Button
            component={Link}
            to="/register"
            variant="contained"
            size="large"
            sx={{ bgcolor: 'white', color: '#0d6efd', fontWeight: 700, px: 4, py: 1.5, borderRadius: '10px' }}
          >
            Create Free Account
          </Button>
        </Container>
      </Box>
    </>
  );
}
