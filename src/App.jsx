import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Scholarships from './pages/Scholarships';
import Contact from './pages/Contact';
import Booking from './pages/Booking';
import './App.css';

const theme = createTheme({
  palette: {
    primary: { main: '#2C3E50' },
    secondary: { main: '#1ABC9C' },
    background: { default: '#F8F9FA' }
  }
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/scholarships" element={<Scholarships />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking" element={<Booking />} />  {/* Add this route */}
          </Routes>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;