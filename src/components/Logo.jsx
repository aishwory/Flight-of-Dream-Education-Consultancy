import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, useTheme } from '@mui/material';

// Import your logo image
import logoImage from '../assets/logo.jpg';

const Logo = ({ variant = 'default' }) => {
  const theme = useTheme();
  
  // For Navbar (small)
  if (variant === 'navbar') {
    return (
      <Box 
        component={Link} 
        to="/" 
        sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          textDecoration: 'none',
          gap: 1.5
        }}
      >
        <Box
          component="img"
          src={logoImage}
          alt="Flight of Dreams Logo"
          sx={{
            height: 40,
            width: 'auto',
            objectFit: 'contain'
          }}
        />
        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
          <Typography variant="h6" sx={{ 
            color: 'white',
            fontWeight: 800,
            letterSpacing: '-0.5px',
            lineHeight: 1
          }}>
            Flight of Dreams
          </Typography>
          <Typography variant="caption" sx={{ 
            color: '#b0b0b0',
            fontSize: '0.7rem',
            letterSpacing: '0.5px',
            display: 'block',
            lineHeight: 1
          }}>
            Education Consultancy
          </Typography>
        </Box>
      </Box>
    );
  }
  
  // For Footer (medium)
  if (variant === 'footer') {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          component="img"
          src={logoImage}
          alt="Flight of Dreams Logo"
          sx={{
            height: 35,
            width: 'auto',
            objectFit: 'contain'
          }}
        />
        <Box>
          <Typography variant="h6" sx={{ 
            color: 'white',
            fontWeight: 700,
            letterSpacing: '-0.5px'
          }}>
            Flight of Dreams
          </Typography>
          <Typography variant="body2" sx={{ 
            color: '#b0b0b0',
            fontSize: '0.8rem'
          }}>
            Education Consultancy
          </Typography>
        </Box>
      </Box>
    );
  }
  
  // Default (large for hero or standalone)
  return (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <Box
        component="img"
        src={logoImage}
        alt="Flight of Dreams Logo"
        sx={{
          height: 100,
          width: 'auto',
          objectFit: 'contain',
          mb: 3
        }}
      />
      <Typography variant="h3" sx={{ 
        fontWeight: 800,
        color: '#1a1a2e',
        letterSpacing: '-1px',
        mb: 1
      }}>
        Flight of Dreams
      </Typography>
      <Typography variant="h5" sx={{ 
        color: '#00b894',
        fontWeight: 500,
        letterSpacing: '1px'
      }}>
        Education Consultancy
      </Typography>
    </Box>
  );
};

export default Logo;