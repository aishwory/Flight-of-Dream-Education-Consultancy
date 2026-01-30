import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  Avatar,
  Box,
  Paper,
  Divider,
  Button,
} from '@mui/material';
import { motion } from 'framer-motion';
import FlagIcon from '@mui/icons-material/Flag';
import VisibilityIcon from '@mui/icons-material/Visibility';
import GroupsIcon from '@mui/icons-material/Groups';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { Link } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const About = () => {
  const team = [
    { 
      name: 'Dr. Aishworya Shrestha', 
      role: 'Director & Founder', 
      exp: '10+ years in International Education',
      avatarColor: '#00b894'
    },
    { 
      name: 'Mike Tyson', 
      role: 'USA Admissions Head', 
      exp: 'Former Admissions Officer, Stanford University',
      avatarColor: '#3498db'
    },
    { 
      name: 'Priya Sigdel', 
      role: 'Australia Admissions Head', 
      exp: '6+ years Australia Education Experience',
      avatarColor: '#9b59b6'
    },
    { 
      name: 'Kalpana Shah', 
      role: 'Visa & Documentation Head', 
      exp: '12+ years visa processing experience',
      avatarColor: '#e74c3c'
    },
    { 
      name: 'David Wilson', 
      role: 'UK Admissions Head', 
      exp: '10+ years UK Education Experience',
      avatarColor: '#f39c12'
    },
  ];

  const milestones = [
    { year: '2018', title: 'Foundation', icon: '🎯', color: '#00b894' },
    { year: '2019', title: 'First 100 Students', icon: '🚀', color: '#3498db' },
    { year: '2020', title: 'Digital Expansion', icon: '💻', color: '#9b59b6' },
    { year: '2021', title: '500+ Milestone', icon: '🏆', color: '#e74c3c' },
    { year: '2022', title: 'Global Recognition', icon: '🌎', color: '#f39c12' },
    { year: '2023', title: '1000+ Achieved', icon: '✨', color: '#1abc9c' },
  ];

  const values = [
    { title: 'Student-Centric', desc: 'Every student gets personalized attention and customized guidance', icon: '🎓', color: '#00b894' },
    { title: 'Transparency', desc: 'Clear processes, honest advice, and no hidden fees', icon: '🔍', color: '#3498db' },
    { title: 'Excellence', desc: 'Highest quality service with attention to every detail', icon: '⭐', color: '#f39c12' },
    { title: 'Integrity', desc: 'Ethical practices and honest recommendations always', icon: '🤝', color: '#2c3e50' },
  ];

  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh' }}>
      {/* Hero Stats Section */}
      <Box sx={{
        bgcolor: '#1a1a2e',
        py: 8,
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative Elements */}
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
        <Box sx={{
          position: 'absolute',
          bottom: -80,
          left: -80,
          width: 200,
          height: 200,
          borderRadius: '50%',
          bgcolor: 'rgba(52, 152, 219, 0.1)',
          filter: 'blur(40px)'
        }} />

        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              {/* Fixed: Added missing comma and simplified - entire text is #00b894 */}
              <Typography variant="h3" sx={{ 
                mb: 3, 
                fontWeight: 900,
                fontSize: { xs: '2.2rem', md: '2.8rem' },
                lineHeight: 1.2,
                color: '#00b894'
              }}>
                Your Trusted Partner in Global Education
              </Typography>
              
              <Typography variant="h6" sx={{ 
                mb: 4,
                color: 'rgba(255,255,255,0.9)', // Changed back to original white with transparency
                lineHeight: 1.6,
                fontSize: '1.1rem'
              }}>
                Flight of Dreams has been transforming student aspirations into international 
                education success stories for over 5 years.
              </Typography>
              
              <Button
                component={Link}
                to="/contact"
                variant="contained"
                size="large"
                sx={{
                  bgcolor: '#00b894',
                  color: 'white',
                  px: 4,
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
                Start Your Journey
              </Button>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Grid container spacing={3}>
                {[
                  { 
                    number: '1000+', 
                    label: 'Students Placed', 
                    icon: '👨‍🎓',
                    color: '#00b894',
                    desc: 'Successful placements worldwide'
                  },
                  { 
                    number: '95%', 
                    label: 'Visa Success', 
                    icon: '✅',
                    color: '#3498db',
                    desc: 'Highest success rate in Nepal'
                  },
                  { 
                    number: '50+', 
                    label: 'Partner Universities', 
                    icon: '🏛️',
                    color: '#9b59b6',
                    desc: 'Top universities globally'
                  },
                  { 
                    number: '5+', 
                    label: 'Years Experience', 
                    icon: '⭐',
                    color: '#f39c12',
                    desc: 'Since 2018'
                  },
                ].map((stat, index) => (
                  <Grid item xs={6} key={index}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card sx={{ 
                        p: 2.5,
                        textAlign: 'center',
                        borderRadius: 3,
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        height: '100%',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          bgcolor: 'rgba(255, 255, 255, 0.15)',
                          transform: 'translateY(-5px)'
                        }
                      }}>
                        <Typography variant="h2" sx={{ 
                          fontSize: '2.8rem',
                          fontWeight: 900,
                          mb: 1,
                          color: stat.color
                        }}>
                          {stat.icon}
                        </Typography>
                        
                        <Typography variant="h3" sx={{ 
                          fontWeight: 900,
                          color: 'white',
                          mb: 0.5,
                          fontSize: { xs: '1.8rem', md: '2.2rem' }
                        }}>
                          {stat.number}
                        </Typography>
                        
                        <Typography variant="h6" sx={{ 
                          fontWeight: 700,
                          color: 'white',
                          mb: 1,
                          fontSize: '0.9rem'
                        }}>
                          {stat.label}
                        </Typography>
                        
                        <Typography variant="caption" sx={{ 
                          color: 'rgba(255,255,255,0.7)',
                          fontSize: '0.75rem',
                          display: 'block'
                        }}>
                          {stat.desc}
                        </Typography>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Founder's Message Section */}
        <Paper elevation={0} sx={{ 
          p: { xs: 3, md: 5 }, 
          mb: 8, 
          borderRadius: 3,
          bgcolor: 'white',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <Box sx={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(0, 184, 148, 0.05) 0%, transparent 70%)',
            borderRadius: '50%',
            transform: 'translate(150px, -150px)'
          }} />
          
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={4}>
              <motion.div whileHover={{ y: -5 }}>
                <Box sx={{ textAlign: 'center', position: 'relative' }}>
                  <Avatar
                    sx={{ 
                      width: 200, 
                      height: 200, 
                      mx: 'auto', 
                      border: '4px solid #00b894',
                      mb: 3,
                      boxShadow: '0 15px 40px rgba(0, 184, 148, 0.3)'
                    }}
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500"
                  />
                </Box>
              </motion.div>
            </Grid>
            
            <Grid item xs={12} md={8}>
              <Box sx={{ position: 'relative' }}>
                <Typography variant="h3" sx={{ 
                  mb: 3, 
                  color: '#1a1a2e',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2
                }}>
                  <Box sx={{
                    width: 6,
                    height: 40,
                    bgcolor: '#00b894',
                    borderRadius: 1
                  }} />
                  A Message From Our Founder
                </Typography>
                
                <Box sx={{ 
                  pl: 3,
                  borderLeft: '4px solid rgba(0, 184, 148, 0.3)',
                  mb: 3
                }}>
                  <Typography paragraph sx={{ 
                    fontSize: '1.1rem', 
                    lineHeight: 1.8,
                    color: '#444',
                    mb: 3,
                    fontStyle: 'italic'
                  }}>
                    "At Flight of Dreams, we believe every student deserves the opportunity to achieve their 
                    international education dreams. With over 10 years of experience, we've witnessed the 
                    transformative power of quality education abroad."
                  </Typography>
                  
                  <Typography paragraph sx={{ 
                    fontSize: '1.1rem', 
                    lineHeight: 1.8,
                    color: '#444',
                    mb: 3
                  }}>
                    Our approach is built on three pillars: personalized guidance, expert mentorship, 
                    and unwavering support. We don't just help with applications; we prepare students 
                    for success in their academic and professional journeys.
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Divider orientation="vertical" flexItem sx={{ bgcolor: '#00b894', height: 40 }} />
                  <Box>
                    <Typography variant="h6" sx={{ 
                      fontWeight: 700,
                      color: '#1a1a2e'
                    }}>
                      Dr. Aishworya Shrestha
                    </Typography>
                    <Typography sx={{ 
                      color: '#00b894',
                      fontWeight: 600,
                      fontSize: '0.9rem'
                    }}>
                      Director & Founder
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Mission & Vision Section */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          <Grid item xs={12} md={6}>
            <motion.div whileHover={{ y: -10 }}>
              <Card sx={{ 
                height: '100%', 
                p: 4,
                borderRadius: 3,
                bgcolor: 'white',
                border: 'none',
                boxShadow: '0 15px 50px rgba(0, 184, 148, 0.15)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <Box sx={{
                  position: 'absolute',
                  top: -50,
                  right: -50,
                  width: 150,
                  height: 150,
                  bgcolor: 'rgba(0, 184, 148, 0.05)',
                  borderRadius: '50%'
                }} />
                
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  mb: 4,
                  gap: 2,
                  position: 'relative'
                }}>
                  <Box sx={{
                    width: 70,
                    height: 70,
                    borderRadius: 3,
                    bgcolor: 'rgba(0, 184, 148, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 20px rgba(0, 184, 148, 0.2)'
                  }}>
                    <FlagIcon sx={{ fontSize: 36, color: '#00b894' }} />
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#1a1a2e' }}>
                      Our Mission
                    </Typography>
                  </Box>
                </Box>
                
                <Typography sx={{ 
                  fontSize: '1.1rem', 
                  lineHeight: 1.8,
                  color: '#444',
                  position: 'relative'
                }}>
                  To empower students with expert mentorship and clear pathways that transform 
                  educational ambitions into tangible achievements. We provide comprehensive 
                  support from university selection to post-arrival assistance, ensuring every 
                  student receives personalized guidance tailored to their unique goals.
                </Typography>
              </Card>
            </motion.div>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <motion.div whileHover={{ y: -10 }}>
              <Card sx={{ 
                height: '100%', 
                p: 4,
                borderRadius: 3,
                bgcolor: '#1a1a2e',
                border: 'none',
                boxShadow: '0 15px 50px rgba(26, 26, 46, 0.2)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <Box sx={{
                  position: 'absolute',
                  bottom: -50,
                  left: -50,
                  width: 150,
                  height: 150,
                  bgcolor: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '50%'
                }} />
                
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  mb: 4,
                  gap: 2,
                  position: 'relative'
                }}>
                  <Box sx={{
                    width: 70,
                    height: 70,
                    borderRadius: 3,
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 20px rgba(255, 255, 255, 0.1)'
                  }}>
                    <VisibilityIcon sx={{ fontSize: 36, color: 'white' }} />
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: 'white' }}>
                      Our Vision
                    </Typography>
                  </Box>
                </Box>
                
                <Typography sx={{ 
                  fontSize: '1.1rem', 
                  lineHeight: 1.8,
                  color: 'rgba(255,255,255,0.9)',
                  position: 'relative'
                }}>
                  To be Nepal's premier global education partner, recognized for excellence in 
                  guiding students toward life-changing opportunities. We envision creating a 
                  community of globally competent leaders who drive positive change through 
                  quality international education experiences.
                </Typography>
              </Card>
            </motion.div>
          </Grid>
        </Grid>

        {/* Core Values Section */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h3" sx={{ 
            mb: 6, 
            fontWeight: 800, 
            color: '#1a1a2e',
            textAlign: 'center'
          }}>
            Our Core Values
          </Typography>
          
          <Grid container spacing={3} justifyContent="center">
            {values.map((value, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card sx={{ 
                    height: '100%',
                    p: 3,
                    textAlign: 'center',
                    borderRadius: 3,
                    bgcolor: 'white',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                    borderTop: `4px solid ${value.color}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    transition: 'all 0.3s ease'
                  }}>
                    <Box sx={{
                      width: 70,
                      height: 70,
                      borderRadius: '50%',
                      bgcolor: `${value.color}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 3,
                      fontSize: '2rem'
                    }}>
                      {value.icon}
                    </Box>
                    
                    <Typography variant="h5" sx={{ 
                      fontWeight: 700,
                      color: '#1a1a2e',
                      mb: 2,
                      textAlign: 'center'
                    }}>
                      {value.title}
                    </Typography>
                    
                    <Typography sx={{ 
                      color: '#666',
                      lineHeight: 1.6,
                      fontSize: '0.95rem',
                      textAlign: 'center'
                    }}>
                      {value.desc}
                    </Typography>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Our Journey Timeline */}
        <Paper sx={{ 
          p: 5, 
          mb: 8, 
          borderRadius: 3,
          bgcolor: 'white',
          boxShadow: '0 15px 50px rgba(0, 0, 0, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <Typography variant="h3" sx={{ 
            mb: 6, 
            fontWeight: 800,
            color: '#1a1a2e',
            textAlign: 'center'
          }}>
            Our Journey Timeline
          </Typography>
          
          <Box sx={{ 
            position: 'relative',
            pl: 3,
            '&::before': {
              content: '""',
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: 4,
              bgcolor: '#00b894',
              borderRadius: 2
            }
          }}>
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Box sx={{ 
                  mb: 6, 
                  pl: 4,
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    left: -10,
                    top: 20,
                    width: 20,
                    height: 20,
                    bgcolor: milestone.color,
                    borderRadius: '50%',
                    border: '4px solid white',
                    boxShadow: '0 0 0 4px rgba(0, 184, 148, 0.2)'
                  }
                }}>
                  <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    mb: 1
                  }}>
                    <Box sx={{
                      width: 50,
                      height: 50,
                      borderRadius: 2,
                      bgcolor: `${milestone.color}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem'
                    }}>
                      {milestone.icon}
                    </Box>
                    <Box>
                      <Typography variant="h5" sx={{ 
                        fontWeight: 800,
                        color: milestone.color,
                        mb: 0.5
                      }}>
                        {milestone.year}
                      </Typography>
                      <Typography variant="h6" sx={{ 
                        fontWeight: 700,
                        color: '#1a1a2e'
                      }}>
                        {milestone.title}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>
        </Paper>

        {/* Expert Team - Stacked Cards Style */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h3" sx={{ 
            mb: 6, 
            fontWeight: 800, 
            color: '#1a1a2e',
            textAlign: 'center'
          }}>
            Meet Our Team
          </Typography>
          
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column',
            gap: 2,
            maxWidth: '600px',
            mx: 'auto'
          }}>
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card sx={{ 
                  p: 3,
                  borderRadius: 2,
                  bgcolor: 'white',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                  borderLeft: `4px solid ${member.avatarColor}`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }
                }}>
                  <Avatar sx={{ 
                    width: 60, 
                    height: 60, 
                    bgcolor: `${member.avatarColor}15`,
                    color: member.avatarColor,
                    fontSize: '1.5rem',
                    fontWeight: 'bold'
                  }}>
                    {member.name.charAt(0)}
                  </Avatar>
                  
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" sx={{ 
                      fontWeight: 700,
                      color: '#1a1a2e',
                      mb: 0.5
                    }}>
                      {member.name}
                    </Typography>
                    
                    <Typography variant="body2" sx={{ 
                      color: member.avatarColor,
                      fontWeight: 600,
                      mb: 1
                    }}>
                      {member.role}
                    </Typography>
                    
                    <Typography variant="caption" sx={{ 
                      color: '#666',
                      fontSize: '0.85rem',
                      lineHeight: 1.4
                    }}>
                      {member.exp}
                    </Typography>
                  </Box>
                </Card>
              </motion.div>
            ))}
          </Box>
        </Box>

        {/* CTA Section */}
        <Paper sx={{ 
          p: 6, 
          borderRadius: 3,
          background: 'linear-gradient(135deg, #1a1a2e 0%, #2c3e50 100%)',
          color: 'white',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(26, 26, 46, 0.3)'
        }}>
          <AutoAwesomeIcon sx={{ fontSize: 60, mb: 3, color: '#00b894' }} />
          
          <Typography variant="h3" sx={{ 
            mb: 3, 
            fontWeight: 800,
            color: 'white'
          }}>
            Ready to Start Your Journey?
          </Typography>
          
          <Typography variant="h6" sx={{ 
            mb: 5,
            color: 'rgba(255,255,255,0.9)',
            maxWidth: '600px',
            mx: 'auto',
            lineHeight: 1.6
          }}>
            Join 1000+ successful students who trusted Flight of Dreams for their 
            international education journey.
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

export default About;