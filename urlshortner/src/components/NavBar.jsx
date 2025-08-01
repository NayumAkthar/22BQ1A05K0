// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { logAction } from '../utils/loggingMiddleware';

export default function Navbar() {
  const handleNavigation = (page) => {
    logAction('NAVIGATION', { page });
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          URL Shortener
        </Typography>
        <Button 
          color="inherit" 
          component={Link} 
          to="/" 
          onClick={() => handleNavigation('Home')}
        >
          Home
        </Button>
        <Button 
          color="inherit" 
          component={Link} 
          to="/stats" 
          onClick={() => handleNavigation('Stats')}
        >
          Statistics
        </Button>
      </Toolbar>
    </AppBar>
  );
}