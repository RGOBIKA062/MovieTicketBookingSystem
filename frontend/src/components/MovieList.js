
import React, { useState } from 'react';
import { Card, CardContent, Typography, Button, Grid, Box, Fade } from '@mui/material';
import SeatSelector from './SeatSelector';

function MovieList() {
  // For demo, static movies. Replace with API call for dynamic data.
  const [movies] = useState([
    { id: 'M101', title: 'Avengers', showTime: '18:00', genre: 'Action', rating: '8.4', poster: 'https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg' },
    { id: 'M102', title: 'Inception', showTime: '20:00', genre: 'Sci-Fi', rating: '8.8', poster: 'https://m.media-amazon.com/images/I/91pR9wKJ3zL._AC_SY679_.jpg' },
  { id: 'M103', title: 'Interstellar', showTime: '21:00', genre: 'Adventure', rating: '8.6', poster: 'https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SY679_.jpg' },
  { id: 'M104', title: 'The Lion King', showTime: '19:30', genre: 'Animation', rating: '8.5', poster: 'https://m.media-amazon.com/images/I/51Qvs9i5a%2BL._AC_.jpg' },
  { id: 'M105', title: 'Frozen II', showTime: '17:00', genre: 'Animation', rating: '6.8', poster: 'https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg' }
  ]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <Grid container spacing={4} justifyContent="center">
      {movies.map(movie => (
        <Grid item xs={12} sm={6} md={4} key={movie.id}>
          <Fade in timeout={700}>
            <Card sx={{ boxShadow: 8, borderRadius: 4, bgcolor: '#f5f5f5', transition: '0.3s', '&:hover': { boxShadow: 16, bgcolor: '#e3f2fd', transform: 'scale(1.03)' } }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', pt: 2 }}>
                <img src={movie.poster} alt={movie.title} style={{ width: '120px', height: '180px', borderRadius: '12px', boxShadow: '0 4px 16px rgba(0,0,0,0.12)' }} />
              </Box>
              <CardContent>
                <Typography variant="h5" align="center" sx={{ fontWeight: 'bold', color: '#1976d2', mb: 1 }}>{movie.title}</Typography>
                <Typography align="center" sx={{ mb: 1, color: '#616161' }}>Genre: <b>{movie.genre}</b></Typography>
                <Typography align="center" sx={{ mb: 1, color: '#ffb300' }}>Rating: <b>{movie.rating}</b></Typography>
                <Typography align="center" sx={{ mb: 2 }}>Show Time: <b>{movie.showTime}</b></Typography>
                <Button variant="contained" color="primary" fullWidth sx={{ py: 1.5, fontSize: 16, fontWeight: 'bold', borderRadius: 2 }} onClick={() => setSelectedMovie(movie)}>
                  Book Now
                </Button>
              </CardContent>
            </Card>
          </Fade>
        </Grid>
      ))}
      {selectedMovie && <SeatSelector movie={selectedMovie} onClose={() => setSelectedMovie(null)} />}
    </Grid>
  );
}

export default MovieList;
