import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Avatar,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Button,
  Divider,
} from '@mui/material';
import {
  Biotech,
  Speed,
  Security,
  Verified,
  Psychology,
  LocalHospital,
  MedicalServices,
  School,
  Timeline,
  EmojiEvents,
  Group,
  Science,
} from '@mui/icons-material';

const AboutPage: React.FC = () => {
  const features = [
    {
      icon: Biotech,
      title: 'Advanced AI Technology',
      description: 'State-of-the-art deep learning models trained on millions of medical images for accurate diagnosis assistance.',
    },
    {
      icon: Speed,
      title: 'Real-time Processing',
      description: 'Get analysis results in under 3 seconds with our optimized inference pipeline and cloud infrastructure.',
    },
    {
      icon: Security,
      title: 'HIPAA Compliant',
      description: 'Enterprise-grade security ensuring patient data privacy and compliance with healthcare regulations.',
    },
    {
      icon: Verified,
      title: 'Clinically Validated',
      description: 'Our models are validated against clinical standards and continuously improved with real-world data.',
    },
  ];

  const teamMembers = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Chief Medical Officer',
      avatar: 'SC',
      background: 'Radiologist with 15+ years experience in medical imaging',
      education: 'MD, PhD from Johns Hopkins University',
    },
    {
      name: 'Dr. Michael Rodriguez',
      role: 'Head of AI Research',
      avatar: 'MR',
      background: 'Former Google Health researcher, expert in computer vision',
      education: 'PhD in Computer Science from Stanford University',
    },
    {
      name: 'Dr. Emily Watson',
      role: 'Clinical Validation Lead',
      avatar: 'EW',
      background: 'Pulmonologist specializing in chest imaging and AI applications',
      education: 'MD from Harvard Medical School',
    },
    {
      name: 'Dr. James Kim',
      role: 'Director of Engineering',
      avatar: 'JK',
      background: 'Healthcare technology expert with 20+ years in medical software',
      education: 'MS in Biomedical Engineering from MIT',
    },
  ];

  const milestones = [
    {
      year: '2021',
      title: 'Company Founded',
      description: 'MedImage AI was founded with the mission to democratize medical imaging analysis.',
    },
    {
      year: '2022',
      title: 'First Model Released',
      description: 'Launched our chest X-ray analysis model with 92% accuracy on NIH dataset.',
    },
    {
      year: '2023',
      title: 'FDA Breakthrough',
      description: 'Received FDA Breakthrough Device Designation for our AI diagnostic platform.',
    },
    {
      year: '2024',
      title: 'Multi-Modal Platform',
      description: 'Expanded to brain and dental imaging analysis, serving 500+ healthcare institutions.',
    },
  ];

  const certifications = [
    'FDA 510(k) Clearance',
    'CE Mark Certification',
    'HIPAA Compliance',
    'SOC 2 Type II',
    'ISO 27001',
    'ISO 13485',
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Card sx={{ mb: 4, background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)', color: 'white' }}>
        <CardContent sx={{ p: 4 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h3" gutterBottom>
                About MedImage AI
              </Typography>
              <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
                Revolutionizing Healthcare Through Artificial Intelligence
              </Typography>
              <Typography variant="body1" sx={{ mb: 3, opacity: 0.8 }}>
                We're on a mission to democratize medical imaging analysis by providing healthcare 
                professionals with AI-powered tools that enhance diagnostic accuracy, reduce analysis 
                time, and improve patient outcomes worldwide.
              </Typography>
              <Button variant="contained" color="secondary" size="large">
                Learn More About Our Technology
              </Button>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box sx={{ fontSize: '6rem', mb: 2 }}>🏥</Box>
                <Typography variant="h6">
                  Trusted by 500+ Healthcare Institutions
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Mission & Vision */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h5" gutterBottom color="primary">
                Our Mission
              </Typography>
              <Typography variant="body1" paragraph>
                To empower healthcare professionals with AI-driven insights that enhance diagnostic 
                accuracy and improve patient care. We believe that artificial intelligence should 
                augment human expertise, not replace it.
              </Typography>
              <Typography variant="body1">
                By providing fast, accurate, and accessible medical imaging analysis, we aim to 
                make world-class diagnostic capabilities available to healthcare providers everywhere, 
                regardless of their location or resources.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h5" gutterBottom color="primary">
                Our Vision
              </Typography>
              <Typography variant="body1" paragraph>
                A world where every patient has access to rapid, accurate medical diagnosis, 
                enabled by artificial intelligence that supports healthcare professionals in 
                making life-saving decisions.
              </Typography>
              <Typography variant="body1">
                We envision a future where AI-assisted medical imaging becomes the standard of 
                care, reducing diagnostic errors, accelerating treatment decisions, and ultimately 
                saving lives through early detection and intervention.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Key Features */}
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Why Choose MedImage AI?
      </Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ height: '100%', textAlign: 'center' }}>
                <CardContent>
                  <Icon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Our Technology */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Our Technology
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e3f2fd' }}>
                <LocalHospital sx={{ fontSize: 40, color: '#1976d2', mb: 1 }} />
                <Typography variant="h6" gutterBottom>
                  Chest X-Ray Analysis
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  EfficientNetV2 architecture trained on 112,120 chest X-ray images
                </Typography>
                <Chip label="92.5% Accuracy" size="small" color="primary" sx={{ mt: 1 }} />
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#f3e5f5' }}>
                <Psychology sx={{ fontSize: 40, color: '#9c27b0', mb: 1 }} />
                <Typography variant="h6" gutterBottom>
                  Brain Scan Analysis
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  ResNet-50 model for detecting neurological conditions in MRI/CT scans
                </Typography>
                <Chip label="89.3% Accuracy" size="small" color="secondary" sx={{ mt: 1 }} />
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e8f5e8' }}>
                <MedicalServices sx={{ fontSize: 40, color: '#2e7d32', mb: 1 }} />
                <Typography variant="h6" gutterBottom>
                  Dental X-Ray Analysis
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  DenseNet-121 for comprehensive oral health assessment
                </Typography>
                <Chip label="94.1% Accuracy" size="small" color="success" sx={{ mt: 1 }} />
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Team */}
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Our Expert Team
      </Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {teamMembers.map((member, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Avatar 
                  sx={{ 
                    width: 80, 
                    height: 80, 
                    mx: 'auto', 
                    mb: 2, 
                    bgcolor: 'primary.main',
                    fontSize: '2rem'
                  }}
                >
                  {member.avatar}
                </Avatar>
                <Typography variant="h6" gutterBottom>
                  {member.name}
                </Typography>
                <Typography variant="body2" color="primary" gutterBottom>
                  {member.role}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {member.background}
                </Typography>
                <Chip label={member.education} size="small" variant="outlined" />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Company Timeline */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Our Journey
          </Typography>
          <List>
            {milestones.map((milestone, index) => (
              <React.Fragment key={index}>
                <ListItem alignItems="flex-start">
                  <ListItemIcon>
                    <Timeline color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Chip label={milestone.year} color="primary" size="small" />
                        <Typography variant="h6">{milestone.title}</Typography>
                      </Box>
                    }
                    secondary={milestone.description}
                  />
                </ListItem>
                {index < milestones.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Certifications & Compliance */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <EmojiEvents sx={{ mr: 1, verticalAlign: 'middle' }} />
                Certifications & Compliance
              </Typography>
              <Grid container spacing={1}>
                {certifications.map((cert, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Chip 
                      label={cert} 
                      variant="outlined" 
                      color="primary" 
                      sx={{ width: '100%', justifyContent: 'flex-start' }}
                    />
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <Science sx={{ mr: 1, verticalAlign: 'middle' }} />
                Research & Publications
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemText 
                    primary="Deep Learning for Chest X-ray Analysis"
                    secondary="Published in Nature Medicine, 2023"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="AI-Assisted Radiology: A Clinical Study"
                    secondary="Journal of Medical Imaging, 2023"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Improving Diagnostic Accuracy with AI"
                    secondary="NEJM AI Journal, 2024"
                  />
                </ListItem>
              </List>
              <Button variant="outlined" size="small" sx={{ mt: 2 }}>
                View All Publications
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AboutPage;