import React, { useState } from 'react';
import { Container, Typography, TextField, Button, Grid, Box } from '@mui/material';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! We will contact you soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h4" sx={{ mb: 6, fontWeight: 'bold', textAlign: 'center' }}>
        Contact Us
      </Typography>

      <Grid container spacing={6}>
        <Grid item xs={12} md={6}>
          <Box>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Get in Touch
            </Typography>
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Your Name"
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                sx={{ mb: 3 }}
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({...form, email: e.target.value})}
                sx={{ mb: 3 }}
              />
              <TextField
                fullWidth
                label="Message"
                multiline
                rows={4}
                value={form.message}
                onChange={(e) => setForm({...form, message: e.target.value})}
                sx={{ mb: 3 }}
              />
              <Button type="submit" variant="contained" sx={{ bgcolor: '#00b894' }}>
                Send Message
              </Button>
            </form>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Contact Info
            </Typography>
            <Typography paragraph>
              <strong>Phone:</strong> +977 5874569/25
            </Typography>
            <Typography paragraph>
              <strong>Email:</strong> info@flightedu.com
            </Typography>
            <Typography paragraph>
              <strong>Hours:</strong> Sun-Fri, 10AM-6PM
            </Typography>
            <Typography>
              <strong>Location:</strong> Jawalakhel, Lalitpur
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Contact;