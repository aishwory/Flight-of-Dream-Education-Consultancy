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
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Modal,
  IconButton,
  Stack,
  Paper,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SchoolIcon from '@mui/icons-material/School';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ScheduleIcon from '@mui/icons-material/Schedule';
import DownloadIcon from '@mui/icons-material/Download';
import CloseIcon from '@mui/icons-material/Close';
import { Link } from 'react-router-dom';

const Programs = () => {
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [openModal, setOpenModal] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);

  const countryData = {
    usa: {
      name: 'United States',
      color: '#3C3B6E',
      key: 'usa',
      currency: 'USD',
      flag: '🇺🇸',
      countryCode: 'US',
      programs: [
        { name: 'Bachelor\'s Degree', duration: '4 years', fee: '$30,000 - $70,000/year', intake: 'August, January' },
        { name: 'Master\'s Degree', duration: '2 years', fee: '$40,000 - $90,000/year', intake: 'August, January' },
        { name: 'Doctoral Programs', duration: '5-7 years', fee: 'Fully Funded with Stipend', intake: 'August' },
        { name: 'Associate Degree', duration: '2 years', fee: '$15,000 - $30,000/year', intake: 'August, January, May' },
      ],
      requirements: ['IELTS 6.5+ or TOEFL 80+', 'SAT for Undergrad', 'GRE for Masters', 'Bank Balance $40,000+', 'I-20 Form'],
    },
    uk: {
      name: 'United Kingdom',
      color: '#C8102E',
      key: 'uk',
      currency: 'GBP',
      flag: '🇬🇧',
      countryCode: 'UK',  // Changed from GB to UK
      programs: [
        { name: 'Foundation Program', duration: '1 year', fee: '£15,000 - £25,000', intake: 'September, January' },
        { name: 'Bachelor\'s Degree', duration: '3 years', fee: '£25,000 - £45,000/year', intake: 'September' },
        { name: 'Master\'s Degree', duration: '1 year', fee: '£30,000 - £50,000', intake: 'September, January' },
        { name: 'MBA Programs', duration: '1-2 years', fee: '£50,000 - £80,000', intake: 'September' },
      ],
      requirements: ['IELTS 6.0-7.0', 'Personal Statement', 'Academic References', 'CAS Letter', 'Test Certificate'],
    },
    australia: {
      name: 'Australia',
      color: '#00843D',
      key: 'australia',
      currency: 'AUD',
      flag: '🇦🇺',
      countryCode: 'AU',
      programs: [
        { name: 'Vocational Courses', duration: '1-2 years', fee: 'A$12,000 - A$25,000/year', intake: 'February, July' },
        { name: 'Bachelor\'s Degree', duration: '3-4 years', fee: 'A$35,000 - A$55,000/year', intake: 'February, July' },
        { name: 'Master\'s Degree', duration: '1.5-2 years', fee: 'A$40,000 - A$65,000/year', intake: 'February, July' },
        { name: 'Post-Study Work Rights', duration: '2-4 years', fee: 'N/A', intake: 'After Graduation' },
      ],
      requirements: ['IELTS 6.0-6.5', 'Genuine Temporary Entrant', 'Health Insurance (OSHC)', 'Confirmation of Enrollment', 'Financial Proof'],
    },
  };

  const handleCountryChange = (event, newValue) => {
    setSelectedCountry(newValue);
  };

  const handleLearnMore = (country, program) => {
    setSelectedProgram({ 
      country: { 
        name: country.name, 
        color: country.color,
        key: country.key,
        currency: country.currency,
        countryCode: country.countryCode
      }, 
      program 
    });
    setOpenModal(true);
  };

  const handleDownloadPDF = (countryName, programName, requirements) => {
    const element = document.createElement('a');
    const requirementsText = requirements.join('\n• ');
    const text = `Flight of Dreams - Study Abroad Program Requirements\n\nProgram: ${programName}\nCountry: ${countryName}\n\nRequirements:\n• ${requirementsText}\n\nContact us for more information: info@flightofdreams.com`;
    
    const blob = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(blob);
    element.download = `${programName.replace(/\s+/g, '-')}-${countryName}-requirements.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Format country code for display
  const formatCountryCode = (code) => {
    const mapping = {
      'GB': 'UK',
      'US': 'USA',
      'AU': 'AUS'
    };
    return mapping[code] || code;
  };

  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh' }}>
      {/* Hero Section */}
      <Box sx={{
        bgcolor: '#1a1a2e',
        py: 6,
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
          bgcolor: 'rgba(0, 184, 148, 0.1)',
          filter: 'blur(40px)'
        }} />
        
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ 
            mb: 3, 
            fontWeight: 900,
            fontSize: { xs: '2.2rem', md: '2.8rem' },
            lineHeight: 1.2,
            color: '#00b894',
            textAlign: 'center'
          }}>
            Study Abroad Programs
          </Typography>
          
          <Typography variant="h6" sx={{ 
            mb: 4,
            color: 'rgba(255,255,255,0.9)',
            lineHeight: 1.6,
            fontSize: '1.1rem',
            textAlign: 'center',
            maxWidth: '800px',
            mx: 'auto'
          }}>
            Your Pathway to Global Education - Explore Programs in Top Destinations with Flight of Dreams
          </Typography>
          
          <Box sx={{ textAlign: 'center' }}>
            <Button
              component={Link}
              to="/contact"
              variant="contained"
              size="large"
              sx={{
                bgcolor: '#00b894',
                color: 'white',
                px: 6,
                py: 1.5,
                fontWeight: 700,
                borderRadius: '50px',
                '&:hover': {
                  bgcolor: '#00a884',
                  transform: 'translateY(-2px)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Free Program Consultation
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Country Tabs */}
        <Paper sx={{ mb: 6, borderRadius: 3, overflow: 'hidden', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)' }}>
          <Tabs 
            value={selectedCountry} 
            onChange={handleCountryChange}
            variant="fullWidth"
            sx={{
              '& .MuiTab-root': {
                py: 2,
                fontSize: '1rem',
                fontWeight: 600,
                transition: 'all 0.3s ease',
              },
              '& .Mui-selected': {
                color: '#fff !important',
                bgcolor: '#00b894',
              }
            }}
          >
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <span>🌍</span>
                  <span>All Countries</span>
                </Box>
              } 
              value="all" 
            />
            {Object.entries(countryData).map(([key, country]) => (
              <Tab 
                key={key}
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <span>{country.flag}</span>
                    <span>{country.name}</span>
                  </Box>
                } 
                value={key} 
              />
            ))}
          </Tabs>
        </Paper>

        {/* Programs Grid */}
        <Grid container spacing={4}>
          {Object.entries(countryData).map(([key, country]) => {
            if (selectedCountry !== 'all' && selectedCountry !== key) return null;
            
            return (
              <Grid item xs={12} key={key}>
                <Card sx={{ 
                  borderLeft: `6px solid ${country.color}`,
                  mb: 4,
                  borderRadius: 3,
                  overflow: 'hidden',
                  boxShadow: '0 15px 50px rgba(0, 0, 0, 0.1)',
                }}>
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                      <Box sx={{
                        width: 60,
                        height: 60,
                        borderRadius: 3,
                        bgcolor: `${country.color}15`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mr: 2,
                        fontSize: '2rem'
                      }}>
                        {country.flag}
                      </Box>
                      <Box>
                        <Typography variant="h4" sx={{ 
                          color: country.color,
                          fontWeight: 800,
                          mb: 0.5
                        }}>
                          Study in {country.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#666' }}>
                          World-class education with excellent post-study opportunities
                        </Typography>
                      </Box>
                    </Box>

                    <Grid container spacing={3}>
                      {country.programs.map((program, idx) => (
                        <Grid item xs={12} md={6} key={idx}>
                          <Card sx={{ 
                            height: '100%',
                            borderRadius: 2,
                            bgcolor: '#fff',
                            border: '1px solid rgba(0,0,0,0.08)',
                            boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                            }
                          }}>
                            <CardContent sx={{ p: 3 }}>
                              <Typography variant="h6" sx={{ 
                                mb: 2,
                                fontWeight: 700,
                                color: '#1a1a2e'
                              }}>
                                {program.name}
                              </Typography>
                              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                                <Chip 
                                  icon={<ScheduleIcon />} 
                                  label={program.duration} 
                                  size="small" 
                                  sx={{ bgcolor: 'rgba(0, 184, 148, 0.1)', color: '#00b894', fontWeight: 600 }}
                                />
                                <Chip 
                                  icon={<AttachMoneyIcon />} 
                                  label={program.fee} 
                                  size="small" 
                                  sx={{ bgcolor: 'rgba(52, 152, 219, 0.1)', color: '#3498db', fontWeight: 600 }}
                                />
                                <Chip 
                                  icon={<SchoolIcon />} 
                                  label={program.intake} 
                                  size="small" 
                                  sx={{ bgcolor: 'rgba(155, 89, 182, 0.1)', color: '#9b59b6', fontWeight: 600 }}
                                />
                              </Box>
                            </CardContent>
                            <CardActions sx={{ px: 3, pb: 3, pt: 0 }}>
                              <Button 
                                size="small" 
                                variant="contained"
                                onClick={() => handleLearnMore(country, program)}
                                sx={{
                                  bgcolor: country.color,
                                  color: 'white',
                                  fontWeight: 600,
                                  borderRadius: '20px',
                                  px: 3,
                                  '&:hover': {
                                    bgcolor: country.color,
                                    opacity: 0.9
                                  }
                                }}
                              >
                                Learn More
                              </Button>
                              <Button 
                                size="small" 
                                variant="outlined"
                                component={Link}
                                to="/contact"
                                sx={{
                                  borderColor: country.color,
                                  color: country.color,
                                  fontWeight: 600,
                                  borderRadius: '20px',
                                  px: 3,
                                  '&:hover': {
                                    borderColor: country.color,
                                    bgcolor: `${country.color}10`
                                  }
                                }}
                              >
                                Apply Now
                              </Button>
                            </CardActions>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>

                    {/* Requirements Accordion */}
                    <Accordion sx={{ 
                      mt: 4,
                      borderRadius: '12px !important',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                      '&:before': { display: 'none' }
                    }}>
                      <AccordionSummary 
                        expandIcon={<ExpandMoreIcon />}
                        sx={{
                          bgcolor: `${country.color}10`,
                          borderRadius: '12px',
                          '&.Mui-expanded': {
                            borderBottomLeftRadius: 0,
                            borderBottomRightRadius: 0,
                          }
                        }}
                      >
                        <Typography sx={{ 
                          fontWeight: 700,
                          color: country.color,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1
                        }}>
                          <SchoolIcon />
                          Admission Requirements for {country.name}
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails sx={{ bgcolor: '#fff', p: 3 }}>
                        <Grid container spacing={2}>
                          {country.requirements.map((req, idx) => (
                            <Grid item xs={12} sm={6} key={idx}>
                              <Box sx={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                p: 2,
                                borderRadius: 2,
                                bgcolor: '#f8f9fa',
                                border: '1px solid rgba(0,0,0,0.08)'
                              }}>
                                <Box sx={{
                                  width: 8,
                                  height: 8,
                                  borderRadius: '50%',
                                  bgcolor: country.color,
                                  mr: 2
                                }} />
                                <Typography>{req}</Typography>
                              </Box>
                            </Grid>
                          ))}
                        </Grid>
                      </AccordionDetails>
                    </Accordion>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {/* Requirements Modal */}
        <Modal
          open={openModal}
          onClose={() => setOpenModal(false)}
          aria-labelledby="requirements-modal"
        >
          <Box sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 500,
            maxWidth: '90%',
            maxHeight: '80vh',
            overflow: 'auto',
            bgcolor: 'background.paper',
            borderRadius: 3,
            boxShadow: 24,
            p: 4,
          }}>
            {selectedProgram && (
              <>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                  <Box>
                    <Typography variant="h5" component="h2" sx={{ 
                      fontWeight: 800,
                      color: selectedProgram.country.color,
                      mb: 1
                    }}>
                      {selectedProgram.program.name}
                    </Typography>
                    <Typography variant="h6" sx={{ color: '#666' }}>
                      Study in {selectedProgram.country.name} ({formatCountryCode(selectedProgram.country.countryCode)})
                    </Typography>
                  </Box>
                  <IconButton 
                    onClick={() => setOpenModal(false)}
                    sx={{ 
                      bgcolor: 'rgba(0,0,0,0.05)',
                      '&:hover': { bgcolor: 'rgba(0,0,0,0.1)' }
                    }}
                  >
                    <CloseIcon />
                  </IconButton>
                </Box>
                
                {/* Program Details */}
                <Box sx={{ 
                  p: 3, 
                  mb: 4, 
                  borderRadius: 2, 
                  bgcolor: '#f8f9fa',
                  border: `1px solid ${selectedProgram.country.color}20`
                }}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="subtitle2" sx={{ color: '#666', mb: 0.5 }}>
                        Duration
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {selectedProgram.program.duration}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="subtitle2" sx={{ color: '#666', mb: 0.5 }}>
                        Tuition Fees
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {selectedProgram.program.fee}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="subtitle2" sx={{ color: '#666', mb: 0.5 }}>
                        Intake Periods
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {selectedProgram.program.intake}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
                
                {/* Requirements */}
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#1a1a2e' }}>
                  Admission Requirements
                </Typography>
                
                <Stack spacing={2} mb={4}>
                  {countryData[selectedProgram.country.key]?.requirements.map((req, idx) => (
                    <Box key={idx} sx={{ 
                      display: 'flex', 
                      alignItems: 'flex-start',
                      p: 2,
                      borderRadius: 2,
                      bgcolor: '#f8f9fa',
                      borderLeft: `4px solid ${selectedProgram.country.color}`
                    }}>
                      <Box sx={{ 
                        width: 24, 
                        height: 24, 
                        borderRadius: '50%', 
                        bgcolor: selectedProgram.country.color,
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mr: 2,
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        flexShrink: 0
                      }}>
                        {idx + 1}
                      </Box>
                      <Typography sx={{ lineHeight: 1.6 }}>{req}</Typography>
                    </Box>
                  ))}
                </Stack>
                
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                  <Button 
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    onClick={() => handleDownloadPDF(
                      selectedProgram.country.name, 
                      selectedProgram.program.name,
                      countryData[selectedProgram.country.key]?.requirements
                    )}
                    sx={{
                      borderColor: selectedProgram.country.color,
                      color: selectedProgram.country.color,
                      fontWeight: 600,
                      borderRadius: '25px',
                      px: 3,
                      '&:hover': {
                        borderColor: selectedProgram.country.color,
                        bgcolor: `${selectedProgram.country.color}10`
                      }
                    }}
                  >
                    Download Requirements
                  </Button>
                  <Button 
                    variant="contained"
                    component={Link}
                    to="/contact"
                    onClick={() => setOpenModal(false)}
                    sx={{
                      bgcolor: selectedProgram.country.color,
                      color: 'white',
                      fontWeight: 600,
                      borderRadius: '25px',
                      px: 4,
                      '&:hover': {
                        bgcolor: selectedProgram.country.color,
                        opacity: 0.9
                      }
                    }}
                  >
                    Book Consultation
                  </Button>
                </Box>
              </>
            )}
          </Box>
        </Modal>

        {/* CTA Section */}
        <Paper sx={{ 
          mt: 8,
          p: 6, 
          borderRadius: 3,
          background: 'linear-gradient(135deg, #1a1a2e 0%, #2c3e50 100%)',
          color: 'white',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(26, 26, 46, 0.3)'
        }}>
          <SchoolIcon sx={{ fontSize: 60, mb: 3, color: '#00b894' }} />
          
          <Typography variant="h3" sx={{ 
            mb: 3, 
            fontWeight: 800,
            color: 'white'
          }}>
            Need Personalized Guidance?
          </Typography>
          
          <Typography variant="h6" sx={{ 
            mb: 5,
            color: 'rgba(255,255,255,0.9)',
            maxWidth: '600px',
            mx: 'auto',
            lineHeight: 1.6
          }}>
            Our expert counselors will help you choose the right program and guide you through the entire application process.
          </Typography>
          
          <Button
            component={Link}
            to="/contact"
            variant="contained"
            size="large"
            sx={{
              bgcolor: '#00b894',
              color: 'white',
              px: 6,
              py: 1.8,
              fontSize: '1.1rem',
              fontWeight: 700,
              borderRadius: '50px',
              minWidth: '250px',
              '&:hover': {
                bgcolor: '#00a884',
                transform: 'translateY(-2px)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            Book Free Consultation
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default Programs;