import React from 'react';
import { Box, Typography } from '@mui/material';

function Footer() {
  return (
    <Box sx={{ bgcolor: '#1976d2', py: 1.5, mt: 6, textAlign: 'center', color: '#fff', borderRadius: 4, boxShadow: 6 }}>
      <Typography variant="body1" sx={{ fontWeight: 'bold', letterSpacing: 1 }}>
        &copy; {new Date().getFullYear()} Movie Booking System. All rights reserved.
      </Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        Designed by GitHub Copilot for extraordinary user experience.
      </Typography>
    </Box>
  );
}

export default Footer;
