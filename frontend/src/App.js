
import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import MovieList from './components/MovieList';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'linear-gradient(135deg, #e3f2fd 0%, #fff 100%)' }}>
      <Header />
      <Container maxWidth="md" sx={{ boxShadow: 6, borderRadius: 4, bgcolor: '#fff', py: 4, mt: 6, flex: 1 }}>
        <MovieList />
      </Container>
      <Box sx={{ mt: 'auto' }}>
        <Footer />
      </Box>
    </Box>
  );
}

export default App;
