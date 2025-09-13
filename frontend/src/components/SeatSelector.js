

import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, Button, Grid, Typography, CircularProgress, Alert, Box } from '@mui/material';
import axios from 'axios';

const seatRows = [
  ['A1', 'A2', 'A3', 'A4', 'A5'],
  ['B1', 'B2', 'B3', 'B4', 'B5']
];

function SeatSelector({ movie, onClose }) {
  const [selectedSeat, setSelectedSeat] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bookedSeats, setBookedSeats] = useState([]);

  // Simulate fetching booked seats (replace with API call if needed)
  // For demo, A2 is always booked
  React.useEffect(() => {
    setBookedSeats(['A2']);
  }, [movie]);

  const handleBook = async () => {
    setLoading(true);
    setError('');
    setStatus('');
    try {
      const res = await axios.post('http://localhost:8081/api/book', {
        movieId: movie.id,
        userId: 'U001',
        seatNo: selectedSeat,
        showTime: movie.showTime,
        status: 'Pending'
      });
      setStatus(res.data);
      setBookedSeats([...bookedSeats, selectedSeat]);
    } catch (err) {
      if (err.response && err.response.data) {
        const data = err.response.data;
        let errorMsg = '';
        if (typeof data === 'string') {
          errorMsg = data;
        } else if (data.error) {
          errorMsg = data.error;
        } else if (data.message) {
          errorMsg = data.message;
        } else {
          errorMsg = JSON.stringify(data);
        }
        setError(errorMsg);
      } else {
        setError('Error booking seat');
      }
    }
    setLoading(false);
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ textAlign: 'center', fontWeight: 'bold', fontSize: 24 }}>
        Book Seat for {movie.title}
      </DialogTitle>
      <DialogContent>
        <Typography align="center" sx={{ mb: 2 }}>Show Time: {movie.showTime}</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
          {seatRows.map((row, i) => (
            <Box key={i} sx={{ display: 'flex', gap: 2, mb: 1 }}>
              {row.map(seat => (
                <Button
                  key={seat}
                  variant={selectedSeat === seat ? 'contained' : 'outlined'}
                  color={bookedSeats.includes(seat) ? 'error' : selectedSeat === seat ? 'primary' : 'success'}
                  onClick={() => setSelectedSeat(seat)}
                  disabled={bookedSeats.includes(seat) || loading}
                  sx={{ minWidth: 56, minHeight: 56, fontWeight: 'bold', fontSize: 18, borderRadius: 2, boxShadow: selectedSeat === seat ? 3 : 0 }}
                >
                  {seat}
                </Button>
              ))}
            </Box>
          ))}
        </Box>
        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2, py: 1.5, fontSize: 18, fontWeight: 'bold', borderRadius: 2 }}
          disabled={!selectedSeat || loading}
          onClick={handleBook}
        >
          {loading ? <CircularProgress size={24} /> : 'Confirm Booking'}
        </Button>
        {status && <Alert severity="success" sx={{ mt: 2, fontSize: 16 }}>{status}</Alert>}
        {error && <Alert severity="error" sx={{ mt: 2, fontSize: 16 }}>{error}</Alert>}
      </DialogContent>
    </Dialog>
  );
}

export default SeatSelector;
