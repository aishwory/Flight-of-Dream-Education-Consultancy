import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Container,
  useMediaQuery,
  Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Logo from './Logo'; // Correct import from same folder

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const isMobile = useMediaQuery('(max-width:900px)');

  const navItems = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'PROGRAMS', path: '/programs' },
    { name: 'SCHOLARSHIPS', path: '/scholarships' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <AppBar position="sticky" elevation={0} sx={{ 
      bgcolor: '#1a1a2e',
      borderBottom: '2px solid #00b894'
    }}>
      <Container maxWidth="xl">
        <Toolbar sx={{ 
          justifyContent: 'space-between',
          py: 1
        }}>
          {/* Logo */}
          <Logo variant="navbar" />
          
          {/* Desktop Navigation */}
          {!isMobile ? (
            <Box sx={{ display: 'flex', gap: 1 }}>
              {navItems.map((item) => (
                <Button
                  key={item.name}
                  component={Link}
                  to={item.path}
                  sx={{ 
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    '&:hover': { 
                      color: '#00b894',
                      bgcolor: 'transparent'
                    }
                  }}
                >
                  {item.name}
                </Button>
              ))}
            </Box>
          ) : (
            <IconButton 
              color="inherit"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>

        {/* Mobile Menu */}
        {isMobile && mobileMenu && (
          <Box sx={{ 
            py: 2, 
            display: 'flex', 
            flexDirection: 'column',
            gap: 0.5
          }}>
            {navItems.map((item) => (
              <Button
                key={item.name}
                fullWidth
                component={Link}
                to={item.path}
                onClick={() => setMobileMenu(false)}
                sx={{ 
                  color: 'white',
                  justifyContent: 'flex-start',
                  px: 3,
                  py: 1.5,
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  '&:hover': { 
                    color: '#00b894',
                    bgcolor: 'rgba(255,255,255,0.1)'
                  }
                }}
              >
                {item.name}
              </Button>
            ))}
          </Box>
        )}
      </Container>
    </AppBar>
  );
};

export default Navbar;