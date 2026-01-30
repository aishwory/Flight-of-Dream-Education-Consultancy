import React from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Card, 
  CardContent,
  LinearProgress,
  Alert,
  Button
} from '@mui/material';
import ConstructionIcon from '@mui/icons-material/Construction';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const Booking = () => {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Card sx={{ textAlign: 'center', p: 4, mb: 4 }}>
        <ConstructionIcon sx={{ fontSize: 80, color: '#FF9800', mb: 2 }} />
        <Typography variant="h3" sx={{ mb: 2, color: '#2C3E50' }}>
          Booking System
        </Typography>
        <Typography variant="h5" sx={{ mb: 4, color: '#1ABC9C' }}>
          🚧 Under Development 🚧
        </Typography>
        
        <Box sx={{ width: '100%', mb: 4 }}>
          <Typography variant="body1" sx={{ mb: 1 }}>Development Progress</Typography>
          <LinearProgress variant="determinate" value={65} sx={{ height: 10, borderRadius: 5 }} />
          <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>65% Complete</Typography>
        </Box>

        <CardContent>
          <Alert severity="info" sx={{ mb: 3 }}>
            Our online booking system for consultations is coming soon! In the meantime, please use the contact form.
          </Alert>
          
          <Typography variant="h6" sx={{ mb: 3 }}>Features Coming:</Typography>
          <Box sx={{ textAlign: 'left', mb: 4, pl: 2 }}>
            <Typography>✓ Online appointment scheduling</Typography>
            <Typography>✓ Counselor selection</Typography>
            <Typography>✓ Calendar integration</Typography>
            <Typography>✓ Reminder notifications</Typography>
            <Typography>✓ Video consultation booking</Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 4 }}>
            <Button 
              variant="contained" 
              startIcon={<CalendarMonthIcon />}
              href="/contact"
              sx={{ bgcolor: '#1ABC9C' }}
            >
              Book via Contact Form
            </Button>
            <Button 
              variant="outlined"
              href="/contact"
            >
              Call for Appointment
            </Button>
          </Box>

          <Typography variant="body2" sx={{ mt: 4, color: 'text.secondary' }}>
            Expected launch: January 2024
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Booking;