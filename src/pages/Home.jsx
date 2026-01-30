import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  Box,
  IconButton,
  Rating,
  Chip,
  alpha,
  Avatar,
} from '@mui/material';
import { motion } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';
import PublicIcon from '@mui/icons-material/Public';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

const Home = () => {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hoveredService, setHoveredService] = useState(null);

  // Testimonials data
  const testimonials = [
    {
      name: 'Nitesh Dangol',
      review: 'Flight of Dreams helped me get into my dream university in the UK with a scholarship! Their guidance was exceptional.',
      rating: 5,
      country: 'University of Manchester, UK',
      program: 'MSc Computer Science'
    },
    {
      name: 'Rubita Dahal',
      review: 'The visa assistance was perfect. I got my Australian student visa in just 3 weeks! Highly recommended.',
      rating: 5,
      country: 'University of Sydney, Australia',
      program: 'MBA'
    },
    {
      name: 'Nisha Aryal',
      review: 'From application to arrival, they supported me at every step. Their post-arrival support made settling in easy.',
      rating: 5,
      country: 'New York University, USA',
      program: 'BSc Engineering'
    },
  ];
  
  // Services data
  const services = [
    { 
      icon: <SchoolIcon sx={{ fontSize: 40 }} />, 
      title: 'University Selection', 
      desc: 'AI-powered matching with 50+ top universities worldwide.',
      color: '#00b894',
      steps: ['Profile Analysis', 'Shortlisting', 'Application Strategy']
    },
    { 
      icon: <PublicIcon sx={{ fontSize: 40 }} />, 
      title: 'Visa Help', 
      desc: '90% success rate with expert document preparation.',
      color: '#3498db',
      steps: ['Documentation', 'Interview Prep', 'Follow-up']
    },
    { 
      icon: <EmojiEventsIcon sx={{ fontSize: 40 }} />, 
      title: 'Scholarship Help', 
      desc: 'Access to $5M+ scholarship pool across institutions.',
      color: '#9b59b6',
      steps: ['Search', 'Application', 'Negotiation']
    },
    { 
      icon: <SupportAgentIcon sx={{ fontSize: 40 }} />, 
      title: 'Pre and Post-Arrival Support', 
      desc: 'Complete settling-in assistance in your new country.',
      color: '#e74c3c',
      steps: ['Accommodation', 'Registration', 'Networking']
    },
  ];

  // Countries data
  const countries = [
    { name: 'USA', students: '450+', icon: '🇺🇸', color: '#2c3e50', topUni: 'Harvard, MIT, Stanford' },
    { name: 'UK', students: '350+', icon: '🇬🇧', color: '#c0392b', topUni: 'Oxford, Cambridge, UCL' },
    { name: 'Australia', students: '200+', icon: '🇦🇺', color: '#2980b9', topUni: 'ANU, Melbourne, Sydney' },
  ];

  // Auto-play testimonials
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Function to get initials from name
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Function to get random color for avatar
  const getAvatarColor = (name) => {
    const colors = ['#00b894', '#3498db', '#9b59b6', '#e74c3c', '#f39c12'];
    const index = name.length % colors.length;
    return colors[index];
  };

  return (
    <Box sx={{ overflow: 'hidden' }}>
      {/* Hero Section */}
      <Box sx={{
        position: 'relative',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #2c3e50 100%)',
        color: 'white',
        overflow: 'hidden',
      }}>
        {/* Animated floating elements */}
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}>
          {[...Array(15)].map((_, i) => (
            <Box
              key={i}
              sx={{
                position: 'absolute',
                width: Math.random() * 30 + 10,
                height: Math.random() * 30 + 10,
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${Math.random() * 3 + 2}s infinite ease-in-out`,
                '@keyframes float': {
                  '0%, 100%': { transform: 'translateY(0px)' },
                  '50%': { transform: 'translateY(-20px)' },
                }
              }}
            />
          ))}
        </Box>

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h1"
              sx={{
                fontWeight: 900,
                mb: 3,
                fontSize: { xs: '2.5rem', md: '4rem' },
                textAlign: 'center',
                background: 'linear-gradient(45deg, #fff, #00b894)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Your Journey to Flight of Dreams
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 4,
                fontSize: { xs: '1.8rem', md: '2.5rem' },
                textAlign: 'center',
                color: '#f8f9fa',
              }}
            >
              Education Begins Here
            </Typography>

            <Typography
              variant="h5"
              sx={{
                mb: 6,
                textAlign: 'center',
                color: 'rgba(255,255,255,0.9)',
                maxWidth: '800px',
                mx: 'auto',
                fontSize: { xs: '1.2rem', md: '1.5rem' },
              }}
            >
              Expert guidance for studying in{' '}
              <Box component="span" sx={{ color: '#00b894', fontWeight: 600 }}>USA</Box>
              {', '}
              <Box component="span" sx={{ color: '#00b894', fontWeight: 600 }}>UK</Box>
              {' & '}
              <Box component="span" sx={{ color: '#00b894', fontWeight: 600 }}>Australia</Box>
            </Typography>

            {/* CTA Buttons */}
            <Box sx={{ 
              display: 'flex', 
              gap: 3, 
              justifyContent: 'center', 
              mt: 6,
              flexWrap: 'wrap' 
            }}>
              <Button
                component={Link}
                to="/programs"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: '#00b894',
                  color: 'white',
                  px: 5,
                  py: 1.8,
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  borderRadius: '50px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  minWidth: '250px',
                  animation: 'pulse 2s infinite',
                  '@keyframes pulse': {
                    '0%': { boxShadow: '0 0 0 0 rgba(0, 184, 148, 0.4)' },
                    '70%': { boxShadow: '0 0 0 10px rgba(0, 184, 148, 0)' },
                    '100%': { boxShadow: '0 0 0 0 rgba(0, 184, 148, 0)' },
                  },
                  '&:hover': {
                    bgcolor: '#00a884',
                    transform: 'translateY(-3px)',
                  }
                }}
              >
                Explore Programs
              </Button>

              <Button
                component={Link}
                to="/contact"
                variant="outlined"
                size="large"
                sx={{
                  color: 'white',
                  borderColor: 'white',
                  borderWidth: 2,
                  px: 5,
                  py: 1.8,
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  borderRadius: '50px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  minWidth: '250px',
                  '&:hover': {
                    borderColor: '#00b894',
                    bgcolor: 'rgba(0, 184, 148, 0.1)',
                  }
                }}
              >
                Free Consultation
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Services Section - Fixed Alignment */}
      <Box sx={{ bgcolor: '#f8f9fa', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{
            textAlign: 'center',
            mb: 6,
            fontWeight: 900,
            color: '#1a1a2e',
            fontSize: { xs: '2.5rem', md: '3rem' },
          }}>
            Our Services
          </Typography>

          <Grid container spacing={4} justifyContent="center">
            {services.map((service, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{
                  height: '100%',
                  p: 3,
                  borderRadius: 3,
                  textAlign: 'center',
                  border: `2px solid ${service.color}`,
                  background: 'white',
                  position: 'relative',
                  overflow: 'hidden',
                  transform: hoveredService === index ? 'translateY(-10px)' : 'translateY(0)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: `0 15px 30px ${alpha(service.color, 0.2)}`
                  }
                }}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
                >
                  {/* Service Icon */}
                  <Box sx={{
                    width: 70,
                    height: 70,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${service.color}, ${alpha(service.color, 0.7)})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                    color: 'white',
                  }}>
                    {service.icon}
                  </Box>

                  <Typography variant="h5" sx={{
                    mb: 2,
                    fontWeight: 700,
                    color: '#1a1a2e',
                    minHeight: '64px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    lineHeight: 1.3
                  }}>
                    {service.title}
                  </Typography>

                  <Typography sx={{
                    color: '#555',
                    lineHeight: 1.6,
                    mb: 3,
                    fontSize: '0.95rem',
                    minHeight: '72px',
                    textAlign: 'center'
                  }}>
                    {service.desc}
                  </Typography>

                  {/* Steps */}
                  <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {service.steps.map((step, i) => (
                      <Chip
                        key={i}
                        label={step}
                        size="small"
                        sx={{
                          m: 0.5,
                          bgcolor: alpha(service.color, 0.1),
                          color: service.color,
                          fontWeight: 500,
                          fontSize: '0.75rem'
                        }}
                      />
                    ))}
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Student Success Stories - Fixed Alignment */}
      <Box sx={{ py: 8, bgcolor: '#ffffff' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{
            textAlign: 'center',
            mb: 6,
            fontWeight: 900,
            color: '#1a1a2e',
            fontSize: { xs: '2.5rem', md: '3rem' }
          }}>
            Student Success Stories
          </Typography>

          <Box sx={{ position: 'relative', maxWidth: 800, mx: 'auto' }}>
            {/* Testimonial Card - Light Version */}
            <Card sx={{
              p: 4,
              borderRadius: 3,
              background: '#ffffff',
              color: '#1a1a2e',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
              borderLeft: '5px solid #00b894',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 15px 40px rgba(0, 184, 148, 0.15)',
              }
            }}>
              <FormatQuoteIcon sx={{
                position: 'absolute',
                top: 20,
                left: 20,
                fontSize: 60,
                color: 'rgba(0, 184, 148, 0.1)'
              }} />

              <Grid container spacing={4} alignItems="center">
                <Grid item xs={12} md={4}>
                  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Avatar
                      sx={{
                        width: 120,
                        height: 120,
                        border: '4px solid #00b894',
                        bgcolor: getAvatarColor(testimonials[testimonialIndex].name),
                        fontSize: '2.5rem',
                        fontWeight: 'bold'
                      }}
                    >
                      {getInitials(testimonials[testimonialIndex].name)}
                    </Avatar>
                  </Box>
                </Grid>
                <Grid item xs={12} md={8}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h5" sx={{ fontWeight: 700, mr: 2, color: '#1a1a2e' }}>
                      {testimonials[testimonialIndex].name}
                    </Typography>
                    <Rating
                      value={testimonials[testimonialIndex].rating}
                      readOnly
                      icon={<StarIcon sx={{ color: '#FFD700' }} />}
                      emptyIcon={<StarBorderIcon sx={{ color: '#FFD700' }} />}
                    />
                  </Box>

                  <Typography variant="body1" sx={{
                    mb: 3,
                    fontSize: '1.1rem',
                    lineHeight: 1.8,
                    fontStyle: 'italic',
                    color: '#2c3e50',
                    textAlign: 'left'
                  }}>
                    "{testimonials[testimonialIndex].review}"
                  </Typography>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'flex-start' }}>
                    <Chip
                      icon={<LocationOnIcon />}
                      label={testimonials[testimonialIndex].country}
                      sx={{ 
                        bgcolor: 'rgba(0, 184, 148, 0.1)', 
                        color: '#00b894',
                        fontWeight: 500 
                      }}
                    />
                    <Chip
                      label={testimonials[testimonialIndex].program}
                      sx={{ 
                        bgcolor: 'rgba(52, 152, 219, 0.1)', 
                        color: '#3498db',
                        fontWeight: 500 
                      }}
                    />
                  </Box>
                </Grid>
              </Grid>
            </Card>

            {/* Carousel Controls */}
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 4, gap: 3 }}>
              <IconButton
                onClick={prevTestimonial}
                sx={{
                  bgcolor: '#f0f0f0',
                  color: '#1a1a2e',
                  '&:hover': { 
                    bgcolor: '#00b894', 
                    color: 'white',
                    transform: 'scale(1.1)' 
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <KeyboardArrowLeftIcon />
              </IconButton>

              <IconButton
                onClick={() => setIsPlaying(!isPlaying)}
                sx={{
                  bgcolor: '#00b894',
                  color: 'white',
                  '&:hover': { 
                    bgcolor: '#00a884',
                    transform: 'scale(1.1)' 
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
              </IconButton>

              <IconButton
                onClick={nextTestimonial}
                sx={{
                  bgcolor: '#f0f0f0',
                  color: '#1a1a2e',
                  '&:hover': { 
                    bgcolor: '#00b894', 
                    color: 'white',
                    transform: 'scale(1.1)' 
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <KeyboardArrowRightIcon />
              </IconButton>
            </Box>

            {/* Testimonial Dots */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
              {testimonials.map((_, index) => (
                <Box
                  key={index}
                  onClick={() => setTestimonialIndex(index)}
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    bgcolor: index === testimonialIndex ? '#00b894' : '#e0e0e0',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.2)',
                      bgcolor: '#00b894'
                    }
                  }}
                />
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Study Destinations */}
      <Box sx={{ bgcolor: '#f8f9fa', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{
            textAlign: 'center',
            mb: 6,
            fontWeight: 900,
            color: '#1a1a2e',
            fontSize: { xs: '2.5rem', md: '3rem' }
          }}>
            Study Destinations
          </Typography>

          <Grid container spacing={4}>
            {countries.map((country, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{
                  p: 4,
                  borderRadius: 3,
                  textAlign: 'center',
                  height: '100%',
                  background: 'white',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.12)',
                    '& .flag-container': {
                      transform: 'scale(1.1)',
                    }
                  }
                }}>
                  {/* Flag Container - No border overlapping */}
                  <Box sx={{
                    position: 'relative',
                    width: 120,
                    height: 80,
                    mx: 'auto',
                    mb: 3,
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    transition: 'transform 0.3s ease',
                    className: 'flag-container'
                  }}>
                    <Box sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '4rem',
                      bgcolor: 'transparent'
                    }}>
                      {country.icon}
                    </Box>
                  </Box>
                  
                  <Typography variant="h3" sx={{ 
                    mb: 2, 
                    fontWeight: 800,
                    color: country.color,
                    fontSize: '2.2rem'
                  }}>
                    {country.name}
                  </Typography>

                  <Typography variant="h6" sx={{ 
                    mb: 3,
                    color: '#2c3e50',
                    fontWeight: 600,
                    fontSize: '1.2rem'
                  }}>
                    {country.students} Students Placed
                  </Typography>

                  <Typography sx={{ 
                    color: '#666',
                    mb: 4,
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    minHeight: '60px'
                  }}>
                    <Box component="span" sx={{ 
                      fontWeight: 600, 
                      color: country.color,
                      display: 'block',
                      mb: 1
                    }}>
                      Top Universities:
                    </Box>
                    {country.topUni}
                  </Typography>

                  <Button
                    component={Link}
                    to={`/programs?country=${country.name.toLowerCase()}`}
                    variant="contained"
                    sx={{
                      bgcolor: country.color,
                      color: 'white',
                      fontWeight: 600,
                      px: 4,
                      py: 1.5,
                      borderRadius: '25px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      fontSize: '0.9rem',
                      '&:hover': {
                        bgcolor: alpha(country.color, 0.9),
                        transform: 'translateY(-2px)',
                        boxShadow: `0 8px 20px ${alpha(country.color, 0.3)}`
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Explore {country.name} Programs
                  </Button>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{
        py: 8,
        textAlign: 'center',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #2c3e50 100%)',
        color: 'white',
        position: 'relative',
      }}>
        <Container maxWidth="md">
          <Typography variant="h2" sx={{
            mb: 3,
            fontWeight: 900,
            fontSize: { xs: '2.5rem', md: '3rem' },
            background: 'linear-gradient(45deg, #fff, #00b894)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Ready to Start Your Journey?
          </Typography>

          <Typography variant="h5" sx={{
            mb: 6,
            color: 'rgba(255,255,255,0.9)',
            maxWidth: 600,
            mx: 'auto'
          }}>
            Book a free consultation with our education experts
          </Typography>

          <Button
            component={Link}
            to="/contact"
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{
              bgcolor: '#00b894',
              color: 'white',
              px: 6,
              py: 2,
              fontSize: '1.2rem',
              fontWeight: 700,
              borderRadius: '50px',
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              minWidth: '300px',
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%': { boxShadow: '0 0 0 0 rgba(0, 184, 148, 0.4)' },
                '70%': { boxShadow: '0 0 0 15px rgba(0, 184, 148, 0)' },
                '100%': { boxShadow: '0 0 0 0 rgba(0, 184, 148, 0)' },
              },
              '&:hover': {
                bgcolor: '#00a884',
                transform: 'translateY(-3px)',
              }
            }}
          >
            Book Free Session Now
          </Button>

          <Typography variant="body2" sx={{ 
            mt: 4, 
            color: 'rgba(255,255,255,0.7)',
            fontSize: '0.9rem'
          }}>
            ⚡ Limited spots available each week
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;