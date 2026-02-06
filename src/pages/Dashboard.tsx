import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Avatar,
  Chip,
  LinearProgress,
  Alert,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
} from '@mui/material';
import {
  LocalHospital,
  Psychology,
  MedicalServices,
  TrendingUp,
  Upload,
  History,
  CheckCircle,
  Schedule,
  Warning,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AnalysisResult } from '../types';
import { analysisService } from '../services/analysisService';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [recentAnalyses, setRecentAnalyses] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalAnalyses: 0,
    completedToday: 0,
    pendingReview: 0,
    accuracy: 0,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Fetch recent analyses
        const response = await analysisService.getAnalysisResults(undefined, 1, 5);
        setRecentAnalyses(response.data || []);
        
        // Calculate mock stats
        setStats({
          totalAnalyses: response.total || 0,
          completedToday: Math.floor(Math.random() * 10) + 1,
          pendingReview: Math.floor(Math.random() * 5),
          accuracy: 0.87 + Math.random() * 0.1, // Mock accuracy between 87-97%
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const analysisTypes = [
    {
      title: 'Chest X-Ray Analysis',
      description: 'Detect pneumonia, cardiomegaly, and other chest conditions using EfficientNetV2 deep learning models.',
      icon: LocalHospital,
      color: '#1976d2',
      path: '/analysis/chest',
      stats: 'Accuracy: 92.5%',
      conditions: ['Pneumonia', 'Cardiomegaly', 'Atelectasis', 'Normal'],
    },
    {
      title: 'Brain Scan Analysis',
      description: 'Advanced neural networks for detecting tumors, hemorrhages, and neurological conditions in MRI/CT scans.',
      icon: Psychology,
      color: '#9c27b0',
      path: '/analysis/brain',
      stats: 'Accuracy: 89.3%',
      conditions: ['Tumor', 'Hemorrhage', 'Edema', 'Normal'],
    },
    {
      title: 'Dental X-Ray Analysis',
      description: 'Comprehensive oral health assessment including caries detection, periodontitis, and dental abnormalities.',
      icon: MedicalServices,
      color: '#2e7d32',
      path: '/analysis/dental',
      stats: 'Accuracy: 94.1%',
      conditions: ['Caries', 'Periodontitis', 'Abscess', 'Healthy'],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle color="success" />;
      case 'processing':
        return <Schedule color="warning" />;
      case 'failed':
        return <Warning color="error" />;
      default:
        return <Schedule color="action" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'processing':
        return 'warning';
      case 'failed':
        return 'error';
      default:
        return 'default';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <Box>
        <Typography variant="h4" gutterBottom>
          Loading Dashboard...
        </Typography>
        <LinearProgress />
      </Box>
    );
  }

  return (
    <Box>
      {/* Welcome Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome back, {user?.name}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Medical Imaging AI Platform - Your comprehensive solution for automated medical image analysis
        </Typography>
      </Box>

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUp color="primary" sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="h4">{stats.totalAnalyses}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Analyses
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <CheckCircle color="success" sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="h4">{stats.completedToday}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Completed Today
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Schedule color="warning" sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="h4">{stats.pendingReview}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pending Review
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUp color="success" sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="h4">{(stats.accuracy * 100).toFixed(1)}%</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Average Accuracy
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Analysis Types */}
        <Grid item xs={12} lg={8}>
          <Typography variant="h5" gutterBottom>
            Medical Image Analysis
          </Typography>
          <Grid container spacing={3}>
            {analysisTypes.map((type) => {
              const Icon = type.icon;
              return (
                <Grid item xs={12} md={6} lg={4} key={type.path}>
                  <Card 
                    sx={{ 
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: 4,
                      },
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar sx={{ bgcolor: type.color, mr: 2 }}>
                          <Icon />
                        </Avatar>
                        <Typography variant="h6" component="h3">
                          {type.title}
                        </Typography>
                      </Box>
                      
                      <Typography variant="body2" color="text.secondary" paragraph>
                        {type.description}
                      </Typography>
                      
                      <Chip 
                        label={type.stats} 
                        size="small" 
                        color="primary" 
                        variant="outlined"
                        sx={{ mb: 1 }}
                      />
                      
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                          Detects: {type.conditions.join(', ')}
                        </Typography>
                      </Box>
                    </CardContent>
                    
                    <CardActions>
                      <Button 
                        size="small" 
                        onClick={() => navigate(type.path)}
                        startIcon={<Upload />}
                      >
                        Start Analysis
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 2, height: 'fit-content' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <History sx={{ mr: 1 }} />
              <Typography variant="h6">
                Recent Analyses
              </Typography>
            </Box>
            
            {recentAnalyses.length === 0 ? (
              <Alert severity="info">
                No recent analyses found. Start your first analysis above!
              </Alert>
            ) : (
              <List>
                {recentAnalyses.map((analysis, index) => (
                  <React.Fragment key={analysis.id}>
                    <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                      <ListItemAvatar>
                        {getStatusIcon(analysis.status)}
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="subtitle2">
                              {analysis.imageName}
                            </Typography>
                            <Chip 
                              label={analysis.type} 
                              size="small" 
                              color="primary"
                              variant="outlined"
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {analysis.predictions?.[0]?.label || 'Processing...'} {analysis.confidence ? `(${(analysis.confidence * 100).toFixed(1)}%)` : ''}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                              <Chip 
                                label={analysis.status} 
                                size="small" 
                                color={getStatusColor(analysis.status) as any}
                                variant="outlined"
                              />
                              <Typography variant="caption" sx={{ ml: 1 }}>
                                {formatDate(analysis.createdAt)}
                              </Typography>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < recentAnalyses.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            )}
            
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Button 
                variant="outlined" 
                onClick={() => navigate('/history')}
                fullWidth
              >
                View All History
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;