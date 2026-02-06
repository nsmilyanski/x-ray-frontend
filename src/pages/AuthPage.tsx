import React, { useState, useEffect } from 'react';
import { Box, Container, Paper, Fade, useTheme } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Login from '../components/auth/Login';
import Signup from '../components/auth/Signup';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();

  useEffect(() => {
    // Redirect if already authenticated
    if (isAuthenticated) {
      const from = (location.state as any)?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const handleSwitchToSignup = () => {
    setIsLogin(false);
  };

  const handleSwitchToLogin = () => {
    setIsLogin(true);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(135deg, ${theme.palette.primary.main}20 0%, ${theme.palette.secondary.main}20 100%)`,
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            radial-gradient(circle at 25% 25%, ${theme.palette.primary.main}15 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, ${theme.palette.secondary.main}15 0%, transparent 50%)
          `,
          zIndex: -1,
        },
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            py: 4,
          }}
        >
          {/* Logo/Header */}
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                color: 'white',
                mb: 3,
              }}
            >
              <Box sx={{ fontSize: '3rem', mb: 1 }}>🏥</Box>
              <Box sx={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                MedImage AI
              </Box>
              <Box sx={{ fontSize: '0.9rem', opacity: 0.9 }}>
                Advanced Medical Imaging Platform
              </Box>
            </Paper>
          </Box>

          {/* Auth Forms */}
          <Fade in={true} timeout={500}>
            <Box sx={{ width: '100%' }}>
              {isLogin ? (
                <Login onSwitchToSignup={handleSwitchToSignup} />
              ) : (
                <Signup onSwitchToLogin={handleSwitchToLogin} />
              )}
            </Box>
          </Fade>

          {/* Footer */}
          <Box sx={{ mt: 4, textAlign: 'center', color: 'text.secondary' }}>
            <Box sx={{ fontSize: '0.875rem', mb: 1 }}>
              Secure • HIPAA Compliant • AI-Powered
            </Box>
            <Box sx={{ fontSize: '0.75rem', opacity: 0.7 }}>
              © 2024 MedImage AI. All rights reserved.
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AuthPage;