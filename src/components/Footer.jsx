import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Box,
  IconButton,
  TextField,
  Button,
  Divider,
} from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import Logo from './Logo';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with: ${email}`);
      setEmail('');
    }
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Scholarships', path: '/scholarships' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    { name: 'University Selection', path: '/services/selection' },
    { name: 'Visa Assistance', path: '/services/visa' },
    { name: 'Scholarship Help', path: '/services/scholarship' },
    { name: 'Pre-arrival Support', path: '/services/pre-arrival' },
  ];

  const countries = [
    { name: 'USA', path: '/programs/usa' },
    { name: 'UK', path: '/programs/uk' },
    { name: 'Australia', path: '/programs/australia' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#1a1a2e',
        color: 'white',
        mt: 'auto',
        pt: 8,
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <Logo variant="footer" />
            <Typography
              variant="body2"
              sx={{
                mt: 3,
                mb: 3,
                color: 'rgba(255,255,255,0.7)',
                lineHeight: 1.6,
                fontSize: '0.95rem',
              }}
            >
              Helping students achieve international education dreams since 2018.
              Your trusted partner for studying abroad in USA, UK, Australia.
            </Typography>

            {/* Social Media */}
            <Box sx={{ display: 'flex', gap: 2 }}>
              <IconButton
                sx={{
                  bgcolor: 'rgba(255,255,255,0.1)',
                  color: 'white',
                  '&:hover': { bgcolor: '#00b894' },
                  transition: 'all 0.3s ease',
                }}
              >
                <FacebookIcon fontSize="small" />
              </IconButton>
              <IconButton
                sx={{
                  bgcolor: 'rgba(255,255,255,0.1)',
                  color: 'white',
                  '&:hover': { bgcolor: '#00b894' },
                  transition: 'all 0.3s ease',
                }}
              >
                <TwitterIcon fontSize="small" />
              </IconButton>
              <IconButton
                sx={{
                  bgcolor: 'rgba(255,255,255,0.1)',
                  color: 'white',
                  '&:hover': { bgcolor: '#00b894' },
                  transition: 'all 0.3s ease',
                }}
              >
                <InstagramIcon fontSize="small" />
              </IconButton>
              <IconButton
                sx={{
                  bgcolor: 'rgba(255,255,255,0.1)',
                  color: 'white',
                  '&:hover': { bgcolor: '#00b894' },
                  transition: 'all 0.3s ease',
                }}
              >
                <LinkedInIcon fontSize="small" />
              </IconButton>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} md={2}>
            <Typography
              variant="h6"
              sx={{
                mb: 3,
                fontWeight: 700,
                color: '#00b894',
                fontSize: '1rem',
              }}
            >
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  style={{ textDecoration: 'none' }}
                >
                  <Typography
                    sx={{
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '0.9rem',
                      '&:hover': {
                        color: '#00b894',
                        transform: 'translateX(5px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {link.name}
                  </Typography>
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Services */}
          <Grid item xs={6} md={2}>
            <Typography
              variant="h6"
              sx={{
                mb: 3,
                fontWeight: 700,
                color: '#00b894',
                fontSize: '1rem',
              }}
            >
              Services
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {services.map((service) => (
                <Link
                  key={service.name}
                  to={service.path}
                  style={{ textDecoration: 'none' }}
                >
                  <Typography
                    sx={{
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '0.9rem',
                      '&:hover': {
                        color: '#00b894',
                        transform: 'translateX(5px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {service.name}
                  </Typography>
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Countries */}
          <Grid item xs={6} md={2}>
            <Typography
              variant="h6"
              sx={{
                mb: 3,
                fontWeight: 700,
                color: '#00b894',
                fontSize: '1rem',
              }}
            >
              Countries
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {countries.map((country) => (
                <Link
                  key={country.name}
                  to={country.path}
                  style={{ textDecoration: 'none' }}
                >
                  <Typography
                    sx={{
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '0.9rem',
                      '&:hover': {
                        color: '#00b894',
                        transform: 'translateX(5px)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {country.name}
                  </Typography>
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Contact & Newsletter */}
          <Grid item xs={12} md={2}>
            <Typography
              variant="h6"
              sx={{
                mb: 3,
                fontWeight: 700,
                color: '#00b894',
                fontSize: '1rem',
              }}
            >
              Contact
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PhoneIcon sx={{ color: '#00b894', fontSize: '1rem' }} />
                <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                  +1 (800) 585-1236
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <EmailIcon sx={{ color: '#00b894', fontSize: '1rem' }} />
                <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                  info@flightedu.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <AccessTimeIcon sx={{ color: '#00b894', fontSize: '1rem' }} />
                <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                  Sun-Fri, 10AM-6PM
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <LocationOnIcon sx={{ color: '#00b894', fontSize: '1rem' }} />
                <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                  Kathmandu, Nepal
                </Typography>
              </Box>
            </Box>

            {/* Newsletter */}
            <Box sx={{ mt: 4 }}>
              <Typography
                variant="h6"
                sx={{
                  mb: 2,
                  fontWeight: 700,
                  color: '#00b894',
                  fontSize: '1rem',
                }}
              >
                Newsletter
              </Typography>
              <Box
                component="form"
                onSubmit={handleSubscribe}
                sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}
              >
                <TextField
                  size="small"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      bgcolor: 'rgba(255,255,255,0.1)',
                      color: 'white',
                      fontSize: '0.85rem',
                      '& fieldset': {
                        borderColor: 'rgba(255,255,255,0.2)',
                      },
                      '&:hover fieldset': {
                        borderColor: '#00b894',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#00b894',
                      },
                    },
                    '& .MuiInputBase-input::placeholder': {
                      color: 'rgba(255,255,255,0.5)',
                      fontSize: '0.85rem',
                    },
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  size="small"
                  sx={{
                    bgcolor: '#00b894',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    '&:hover': {
                      bgcolor: '#00a884',
                    },
                  }}
                >
                  Subscribe
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider
          sx={{
            my: 4,
            bgcolor: 'rgba(255,255,255,0.1)',
          }}
        />

        {/* Copyright */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography
            sx={{
              color: 'rgba(255,255,255,0.6)',
              fontSize: '0.85rem',
            }}
          >
            © {new Date().getFullYear()} Flight of Dreams. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link to="/privacy" style={{ textDecoration: 'none' }}>
              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '0.85rem',
                  '&:hover': { color: '#00b894' },
                  transition: 'color 0.3s ease',
                }}
              >
                Privacy Policy
              </Typography>
            </Link>
            <Link to="/terms" style={{ textDecoration: 'none' }}>
              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '0.85rem',
                  '&:hover': { color: '#00b894' },
                  transition: 'color 0.3s ease',
                }}
              >
                Terms of Service
              </Typography>
            </Link>
            <Link to="/sitemap" style={{ textDecoration: 'none' }}>
              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '0.85rem',
                  '&:hover': { color: '#00b894' },
                  transition: 'color 0.3s ease',
                }}
              >
                Sitemap
              </Typography>
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;