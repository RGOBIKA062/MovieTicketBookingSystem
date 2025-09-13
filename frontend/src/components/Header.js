import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';

function Header() {
  return (
    <AppBar position="static" sx={{
      background: 'linear-gradient(90deg, #1976d2 60%, #64b5f6 100%)',
      boxShadow: 8,
      borderRadius: 0,
      minHeight: 80,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      <Toolbar sx={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 80 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="h3" sx={{ fontWeight: 'bold', letterSpacing: 3, color: '#fff', textShadow: '2px 2px 8px #1565c0' }}>
            Movie Booking System
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
