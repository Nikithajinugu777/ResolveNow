import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AppBar, Toolbar, Typography, Button, Box, Container, Avatar, Menu, MenuItem } from '@mui/material';
import { useState } from 'react';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsIcon from '@mui/icons-material/Settings';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    logout();
    handleMenuClose();
    navigate('/');
  };

  const dashboardLink = user 
    ? (user.userType === 'admin' ? '/admin' : user.userType === 'agent' ? '/agent' : '/dashboard') 
    : '/';

  return (
    <AppBar 
      position="sticky" 
      sx={{ 
        bgcolor: '#ffffff',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        borderBottom: '1px solid #f0f0f0'
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', py: 1.2 }}>
          {/* Logo */}
          <Typography
            component={Link}
            to={dashboardLink}
            sx={{ 
              fontWeight: 900, 
              color: '#1a1d29', 
              textDecoration: 'none', 
              fontSize: '1.4rem',
              letterSpacing: '-0.5px',
              '&:hover': { opacity: 0.8 }
            }}
          >
            <span style={{ color: '#0d6efd' }}>Resolve</span>Now
          </Typography>

          {/* Right Navigation */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            {user ? (
              <>
                {/* User Info and Avatar */}
                <Box 
                  onClick={handleMenuOpen}
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1.5,
                    cursor: 'pointer',
                    px: 1.5,
                    py: 0.75,
                    borderRadius: '8px',
                    transition: 'background-color 0.2s',
                    '&:hover': { bgcolor: '#f5f5f5' }
                  }}
                >
                  <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
                    <Typography sx={{ color: '#1a1d29', fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.2 }}>
                      {user.name.split(' ')[0]}
                    </Typography>
                    <Typography sx={{ color: '#999', fontSize: '0.75rem' }}>
                      {user.userType.charAt(0).toUpperCase() + user.userType.slice(1)}
                    </Typography>
                  </Box>
                  <Avatar 
                    sx={{ 
                      width: 36, 
                      height: 36, 
                      bgcolor: '#0d6efd',
                      fontWeight: 800,
                      color: '#fff',
                      fontSize: '0.9rem'
                    }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </Avatar>
                </Box>

                {/* Profile Menu */}
                <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={handleMenuClose}>
                  <MenuItem disabled sx={{ color: '#999', fontWeight: 500, fontSize: '0.85rem' }}>
                    {user.email}
                  </MenuItem>
                  <MenuItem onClick={handleMenuClose} sx={{ py: 1 }}>
                    <SettingsIcon sx={{ mr: 1, fontSize: 18 }} /> Settings
                  </MenuItem>
                  <MenuItem onClick={handleLogout} sx={{ color: '#dc3545', fontWeight: 600 }}>
                    <LogoutIcon sx={{ mr: 1, fontSize: 18 }} /> Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button 
                  color="inherit" 
                  component={Link} 
                  to="/login" 
                  sx={{ 
                    color: '#1a1d29', 
                    fontWeight: 700,
                    textTransform: 'none',
                    fontSize: '0.95rem',
                    '&:hover': { color: '#0d6efd' }
                  }}
                >
                  Sign In
                </Button>
                <Button 
                  variant="contained" 
                  component={Link} 
                  to="/register" 
                  sx={{ 
                    bgcolor: '#0d6efd',
                    color: '#fff',
                    fontWeight: 700,
                    borderRadius: '6px',
                    textTransform: 'none',
                    fontSize: '0.95rem',
                    px: 2.5,
                    '&:hover': { bgcolor: '#0a58ca' }
                  }}
                >
                  Get Started
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
