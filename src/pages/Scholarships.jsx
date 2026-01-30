import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Box,
  TextField,
  InputAdornment,
  Paper,
  IconButton,
  Stack,
  Divider,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import SchoolIcon from '@mui/icons-material/School';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import FlagIcon from '@mui/icons-material/Flag';
import StarIcon from '@mui/icons-material/Star';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import DownloadIcon from '@mui/icons-material/Download';
import InfoIcon from '@mui/icons-material/Info';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const Scholarships = () => {
  const [search, setSearch] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const scholarships = [
    {
      id: 1,
      name: 'Knight-Hennessy Scholars Program',
      country: 'USA',
      amount: 'Fully Funded ($300,000+)',
      deadline: 'Jan 3, 2026',
      level: 'Masters, PhD',
      university: 'Stanford University',
      coverage: 'Tuition, Stipend, Travel',
      requirements: ['GPA 3.7+', 'TOEFL 100+/IELTS 7.0+', 'Leadership experience', '2 recommendation letters'],
      rating: 5,
      spots: '15 spots/year',
      type: 'Prestige',
    },
    {
      id: 2,
      name: 'Chevening Scholarship',
      country: 'UK',
      amount: 'Full Funding (£50,000+)',
      deadline: 'Nov 7, 2025',
      level: 'Masters',
      university: 'All UK Universities',
      coverage: 'Tuition, Living, Travel',
      requirements: ['2+ years work experience', 'IELTS 6.5+', 'Leadership potential', 'UK university offer'],
      rating: 5,
      spots: '1,500 globally',
      type: 'Government',
    },
    {
      id: 3,
      name: 'Australia Awards Scholarship',
      country: 'Australia',
      amount: 'Fully Funded (A$300,000+)',
      deadline: 'Apr 30, 2025',
      level: 'Masters, PhD',
      university: 'Australian Universities',
      coverage: 'Full tuition, Allowance, Insurance',
      requirements: ['Minimum 2 years work exp', 'IELTS 6.5+', 'Relevant field experience', 'Development impact'],
      rating: 5,
      spots: 'Limited',
      type: 'Government',
    },
    {
      id: 4,
      name: 'Gates Cambridge Scholarship',
      country: 'UK',
      amount: 'Full Funding (£60,000+)',
      deadline: 'Oct 11, 2025',
      level: 'PhD',
      university: 'University of Cambridge',
      coverage: 'Tuition, Maintenance, Travel',
      requirements: ['Outstanding academic record', 'Leadership potential', 'Commitment to others', 'Reasons for choice'],
      rating: 5,
      spots: '80 annually',
      type: 'Prestige',
    },
    {
      id: 5,
      name: 'Fulbright Scholarship',
      country: 'USA',
      amount: 'Fully Funded ($50,000+)',
      deadline: 'Feb 28, 2025',
      level: 'Masters, PhD',
      university: 'US Universities',
      coverage: 'Tuition, Stipend, Insurance',
      requirements: ['Academic excellence', 'Leadership qualities', 'TOEFL 100+', 'Study objectives'],
      rating: 5,
      spots: '4,000+ annually',
      type: 'Government',
    },
    {
      id: 6,
      name: 'Rhodes Scholarship',
      country: 'UK',
      amount: 'Fully Funded (£70,000+)',
      deadline: 'Jul 31, 2025',
      level: 'Masters, PhD',
      university: 'University of Oxford',
      coverage: 'Tuition, Stipend, Travel',
      requirements: ['Academic excellence', 'Leadership', 'Moral character', 'Physical vigor'],
      rating: 5,
      spots: '100 globally',
      type: 'Prestige',
    },
    {
      id: 7,
      name: 'Commonwealth Scholarship',
      country: 'UK',
      amount: 'Fully Funded (£40,000+)',
      deadline: 'Dec 18, 2024',
      level: 'Masters, PhD',
      university: 'UK Universities',
      coverage: 'Tuition, Travel, Stipend',
      requirements: ['Commonwealth citizen', 'Bachelor degree 2:1', 'Work experience', 'Development impact'],
      rating: 4,
      spots: '800+ annually',
      type: 'Commonwealth',
    },
    {
      id: 8,
      name: 'Endeavour Scholarships',
      country: 'Australia',
      amount: 'Full Funding (A$250,000+)',
      deadline: 'Jun 30, 2025',
      level: 'Masters, PhD',
      university: 'Australian Universities',
      coverage: 'Tuition, Travel, Monthly stipend',
      requirements: ['Academic achievement', 'Leadership potential', 'International engagement', 'Study plan'],
      rating: 4,
      spots: '100 annually',
      type: 'Government',
    },
  ];

  const filteredScholarships = scholarships.filter(scholarship => {
    const matchesSearch = scholarship.name.toLowerCase().includes(search.toLowerCase()) ||
                         scholarship.university.toLowerCase().includes(search.toLowerCase());
    const matchesLevel = selectedLevel === 'all' || 
                         scholarship.level.toLowerCase().includes(selectedLevel.toLowerCase());
    return matchesSearch && matchesLevel;
  });

  const getCountryColor = (country) => {
    const colors = { 
      'USA': '#3C3B6E', 
      'UK': '#C8102E', 
      'Australia': '#00843D',
    };
    return colors[country] || '#666';
  };

  const getCountryFlag = (country) => {
    const flags = { 
      'USA': '🇺🇸', 
      'UK': '🇬🇧', 
      'Australia': '🇦🇺',
    };
    return flags[country] || '🌍';
  };

  const getCountryCurrency = (country) => {
    const currencies = { 
      'USA': '$', 
      'UK': '£', 
      'Australia': 'A$',
    };
    return currencies[country] || '$';
  };

  const levelOptions = [
    { value: 'all', label: 'All Levels', count: scholarships.length },
    { value: 'masters', label: 'Masters', count: scholarships.filter(s => s.level.toLowerCase().includes('masters')).length },
    { value: 'phd', label: 'PhD', count: scholarships.filter(s => s.level.toLowerCase().includes('phd')).length },
  ];

  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh' }}>
      {/* Hero Section */}
      <Box sx={{
        background: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)',
        py: 8,
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <Box sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: '50%',
          bgcolor: 'rgba(255, 215, 0, 0.1)',
          filter: 'blur(40px)'
        }} />
        
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Chip 
                label="Fully Funded Opportunities" 
                icon={<EmojiEventsIcon />}
                sx={{ 
                  bgcolor: 'rgba(255, 255, 255, 0.2)', 
                  color: 'white',
                  fontWeight: 'bold',
                  mb: 3,
                  px: 2,
                  py: 1,
                  backdropFilter: 'blur(10px)'
                }} 
              />
              
              <Typography variant="h3" sx={{ 
                mb: 3, 
                fontWeight: 900,
                fontSize: { xs: '2.2rem', md: '3rem' },
                lineHeight: 1.2,
                color: '#FFD700'
              }}>
                Discover Your 
                <Box component="span" sx={{ color: 'white', display: 'block' }}>Scholarship Pathway</Box>
              </Typography>
              
              <Typography variant="h6" sx={{ 
                mb: 4,
                color: 'rgba(255,255,255,0.9)',
                lineHeight: 1.6,
                fontSize: '1.1rem'
              }}>
                Access exclusive fully-funded scholarship opportunities from top universities worldwide. 
                Let us guide you to financial freedom for your international education.
              </Typography>
              
              <Button
                component={Link}
                to="/contact"
                variant="contained"
                size="large"
                sx={{
                  bgcolor: '#FFD700',
                  color: '#1a237e',
                  px: 5,
                  py: 1.5,
                  fontWeight: 900,
                  borderRadius: '50px',
                  fontSize: '1.1rem',
                  '&:hover': {
                    bgcolor: '#FFC400',
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Get Free Scholarship Assessment
              </Button>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Paper sx={{ 
                p: 4, 
                borderRadius: 3,
                bgcolor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}>
                <Typography variant="h5" sx={{ mb: 3, color: '#FFD700', fontWeight: 700 }}>
                  Why Choose Our Scholarship Service?
                </Typography>
                <Stack spacing={2}>
                  {[
                    '✓ 90 Success Rate in Scholarship Applications',
                    '✓ 500+ Students Successfully Funded',
                    '✓ Personalized Application Strategy',
                    '✓ Expert Essay & SOP Review',
                    '✓ Mock Interview Preparation',
                    '✓ End-to-End Application Support'
                  ].map((item, idx) => (
                    <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <StarIcon sx={{ color: '#FFD700', fontSize: '1.2rem' }} />
                      <Typography sx={{ color: 'white' }}>{item}</Typography>
                    </Box>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Search and Filter */}
        <Paper sx={{ 
          p: 4, 
          mb: 6, 
          borderRadius: 3,
          bgcolor: 'white',
          boxShadow: '0 15px 50px rgba(0, 0, 0, 0.1)',
          position: 'relative'
        }}>
          <Typography variant="h4" sx={{ 
            mb: 4, 
            fontWeight: 800, 
            color: '#1a237e',
            textAlign: 'center'
          }}>
            Find Your Perfect Scholarship
          </Typography>
          
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <TextField
                fullWidth
                placeholder="Search scholarships by name, university, or country..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#1a237e' }} />
                    </InputAdornment>
                  ),
                  sx: {
                    borderRadius: '50px',
                    bgcolor: '#f8f9fa',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(26, 35, 126, 0.2)',
                    }
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <FilterListIcon sx={{ color: '#1a237e' }} />
                <Typography variant="body2" sx={{ color: '#666', mr: 2 }}>Filter by:</Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {levelOptions.map((option) => (
                    <Chip
                      key={option.value}
                      label={`${option.label} (${option.count})`}
                      onClick={() => setSelectedLevel(option.value)}
                      color={selectedLevel === option.value ? 'primary' : 'default'}
                      variant={selectedLevel === option.value ? 'filled' : 'outlined'}
                      sx={{
                        fontWeight: 600,
                        '&.MuiChip-filledPrimary': {
                          bgcolor: '#1a237e',
                          color: 'white'
                        }
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Grid>
          </Grid>
          
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, gap: 2, flexWrap: 'wrap' }}>
            {['USA', 'UK', 'Australia'].map((country) => (
              <Chip
                key={country}
                icon={<FlagIcon />}
                label={`${country} (${getCountryCurrency(country)})`}
                sx={{
                  bgcolor: `${getCountryColor(country)}10`,
                  color: getCountryColor(country),
                  fontWeight: 600,
                  px: 2
                }}
              />
            ))}
          </Box>
        </Paper>

        {/* Results Count */}
        <Typography variant="h6" sx={{ mb: 4, color: '#666' }}>
          Found <Box component="span" sx={{ color: '#1a237e', fontWeight: 800 }}>{filteredScholarships.length}</Box> scholarships matching your criteria
        </Typography>

        {/* Scholarship Cards */}
        <Grid container spacing={4}>
          {filteredScholarships.map((scholarship) => (
            <Grid item xs={12} md={6} lg={4} key={scholarship.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card sx={{ 
                  height: '100%',
                  borderRadius: 3,
                  bgcolor: 'white',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
                  border: '1px solid rgba(0,0,0,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                  }
                }}>
                  {/* Scholarship Header */}
                  <Box sx={{ 
                    p: 3, 
                    pb: 2,
                    bgcolor: `${getCountryColor(scholarship.country)}10`,
                    borderTopLeftRadius: 12,
                    borderTopRightRadius: 12,
                  }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Chip 
                        label={scholarship.type}
                        size="small"
                        sx={{ 
                          bgcolor: getCountryColor(scholarship.country),
                          color: 'white',
                          fontWeight: 700,
                          fontSize: '0.75rem'
                        }}
                      />
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {[...Array(scholarship.rating)].map((_, i) => (
                          <StarIcon key={i} sx={{ color: '#FFD700', fontSize: '1rem' }} />
                        ))}
                      </Box>
                    </Box>
                    
                    <Typography variant="h6" sx={{ 
                      fontWeight: 800,
                      color: getCountryColor(scholarship.country),
                      mb: 1,
                      lineHeight: 1.3
                    }}>
                      {scholarship.name}
                    </Typography>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>
                        {getCountryFlag(scholarship.country)} {scholarship.country}
                      </Typography>
                      <Divider orientation="vertical" flexItem />
                      <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>
                        🏛️ {scholarship.university}
                      </Typography>
                    </Box>
                  </Box>

                  <CardContent sx={{ p: 3, flexGrow: 1 }}>
                    {/* Quick Stats */}
                    <Grid container spacing={2} sx={{ mb: 3 }}>
                      <Grid item xs={6}>
                        <Box sx={{ 
                          p: 2, 
                          borderRadius: 2, 
                          bgcolor: 'rgba(0, 184, 148, 0.1)',
                          textAlign: 'center'
                        }}>
                          <AttachMoneyIcon sx={{ color: '#00b894', mb: 1 }} />
                          <Typography variant="body2" sx={{ fontWeight: 700, color: '#00b894' }}>
                            {scholarship.amount}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box sx={{ 
                          p: 2, 
                          borderRadius: 2, 
                          bgcolor: 'rgba(231, 76, 60, 0.1)',
                          textAlign: 'center'
                        }}>
                          <CalendarTodayIcon sx={{ color: '#e74c3c', mb: 1 }} />
                          <Typography variant="body2" sx={{ fontWeight: 700, color: '#e74c3c' }}>
                            {scholarship.deadline}
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>

                    {/* Coverage */}
                    <Typography variant="subtitle2" sx={{ mb: 1, color: '#666', fontWeight: 600 }}>
                      Covers: {scholarship.coverage}
                    </Typography>

                    {/* Requirements Preview */}
                    <Typography variant="subtitle2" sx={{ mb: 1, color: '#666', fontWeight: 600 }}>
                      Key Requirements:
                    </Typography>
                    <Box sx={{ mb: 3 }}>
                      {scholarship.requirements.slice(0, 2).map((req, idx) => (
                        <Box key={idx} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Box sx={{ 
                            width: 6, 
                            height: 6, 
                            borderRadius: '50%', 
                            bgcolor: getCountryColor(scholarship.country), 
                            mr: 1.5 
                          }} />
                          <Typography variant="body2" sx={{ color: '#666', fontSize: '0.85rem' }}>
                            {req}
                          </Typography>
                        </Box>
                      ))}
                      {scholarship.requirements.length > 2 && (
                        <Typography variant="body2" sx={{ color: '#1a237e', fontWeight: 600, ml: 2.5 }}>
                          +{scholarship.requirements.length - 2} more requirements
                        </Typography>
                      )}
                    </Box>

                    {/* Spots Available */}
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      p: 2, 
                      borderRadius: 2, 
                      bgcolor: 'rgba(26, 35, 126, 0.05)',
                      mt: 'auto'
                    }}>
                      <InfoIcon sx={{ color: '#1a237e', mr: 1.5 }} />
                      <Typography variant="caption" sx={{ color: '#1a237e', fontWeight: 600 }}>
                        Available spots: {scholarship.spots}
                      </Typography>
                    </Box>
                  </CardContent>
                  
                  <CardActions sx={{ p: 3, pt: 0 }}>
                    <Button 
                      variant="contained" 
                      fullWidth
                      sx={{
                        bgcolor: getCountryColor(scholarship.country),
                        color: 'white',
                        fontWeight: 700,
                        borderRadius: '25px',
                        py: 1.2,
                        '&:hover': {
                          bgcolor: getCountryColor(scholarship.country),
                          opacity: 0.9
                        }
                      }}
                    >
                      Apply Now
                    </Button>
                    <Button 
                      variant="outlined" 
                      fullWidth
                      startIcon={<DownloadIcon />}
                      sx={{
                        borderColor: getCountryColor(scholarship.country),
                        color: getCountryColor(scholarship.country),
                        fontWeight: 600,
                        borderRadius: '25px',
                        py: 1.2,
                        '&:hover': {
                          borderColor: getCountryColor(scholarship.country),
                          bgcolor: `${getCountryColor(scholarship.country)}10`
                        }
                      }}
                    >
                      Download Guide
                    </Button>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Scholarship Statistics */}
        <Paper sx={{ 
          mt: 8, 
          p: 5, 
          borderRadius: 3,
          bgcolor: 'white',
          boxShadow: '0 15px 50px rgba(0, 0, 0, 0.1)',
        }}>
          <Typography variant="h4" sx={{ 
            mb: 4, 
            fontWeight: 800, 
            color: '#1a237e',
            textAlign: 'center'
          }}>
            Scholarship Success Metrics
          </Typography>
          
          <Grid container spacing={4}>
            {[
              { number: '$5M+', label: 'Total Scholarship Secured', color: '#00b894' },
              { number: '500+', label: 'Students Successfully Funded', color: '#3498db' },
              { number: '90%', label: 'Application Success Rate', color: '#9b59b6' },
              { number: '100+', label: 'Partner Universities', color: '#f39c12' },
            ].map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" sx={{ 
                    fontWeight: 900,
                    color: stat.color,
                    mb: 1,
                    fontSize: { xs: '2.5rem', md: '3rem' }
                  }}>
                    {stat.number}
                  </Typography>
                  <Typography variant="h6" sx={{ 
                    color: '#666',
                    fontWeight: 600
                  }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* CTA Section */}
        <Paper sx={{ 
          mt: 8,
          p: 6, 
          borderRadius: 3,
          background: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)',
          color: 'white',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(26, 35, 126, 0.3)'
        }}>
          <EmojiEventsIcon sx={{ fontSize: 60, mb: 3, color: '#FFD700' }} />
          
          <Typography variant="h3" sx={{ 
            mb: 3, 
            fontWeight: 800,
            color: 'white'
          }}>
            Ready to Secure Your Scholarship?
          </Typography>
          
          <Typography variant="h6" sx={{ 
            mb: 5,
            color: 'rgba(255,255,255,0.9)',
            maxWidth: '600px',
            mx: 'auto',
            lineHeight: 1.6
          }}>
            Our scholarship experts have helped hundreds of students secure full funding. 
            Let us craft your winning application strategy.
          </Typography>
          
          <Button
            component={Link}
            to="/contact"
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{
              bgcolor: '#FFD700',
              color: '#1a237e',
              px: 6,
              py: 1.8,
              fontSize: '1.1rem',
              fontWeight: 900,
              borderRadius: '50px',
              minWidth: '300px',
              '&:hover': {
                bgcolor: '#FFC400',
                transform: 'translateY(-2px)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            Get Free Scholarship Assessment
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default Scholarships;