import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Button,
  Alert,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  Description,
  ExpandMore,
  LocalHospital,
  Psychology,
  MedicalServices,
  Code,
  Api,
  Security,
  Speed,
  CheckCircle,
  Link,
} from '@mui/icons-material';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`documentation-tabpanel-${index}`}
      aria-labelledby={`documentation-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const DocumentationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const apiEndpoints = [
    {
      method: 'POST',
      path: '/api/auth/login',
      description: 'Authenticate user and receive access token',
      parameters: [
        { name: 'email', type: 'string', required: true, description: 'User email address' },
        { name: 'password', type: 'string', required: true, description: 'User password' },
      ],
      response: {
        success: true,
        data: {
          user: { id: '1', email: 'user@example.com', name: 'Dr. Smith', role: 'doctor' },
          token: 'jwt_token_here',
        },
      },
    },
    {
      method: 'POST',
      path: '/api/analysis/upload',
      description: 'Upload and analyze medical image',
      parameters: [
        { name: 'image', type: 'file', required: true, description: 'Medical image file (PNG, JPG, DICOM)' },
        { name: 'type', type: 'string', required: true, description: 'Analysis type: chest, brain, or dental' },
      ],
      response: {
        success: true,
        data: {
          id: 'analysis_123',
          type: 'chest',
          predictions: [
            { label: 'Normal', confidence: 0.85, description: 'No abnormalities detected' },
          ],
          confidence: 0.85,
          status: 'completed',
        },
      },
    },
    {
      method: 'GET',
      path: '/api/analysis/results',
      description: 'Get paginated list of analysis results',
      parameters: [
        { name: 'page', type: 'number', required: false, description: 'Page number (default: 1)' },
        { name: 'limit', type: 'number', required: false, description: 'Items per page (default: 10)' },
        { name: 'type', type: 'string', required: false, description: 'Filter by analysis type' },
      ],
      response: {
        success: true,
        data: {
          data: ['array of analysis results'],
          total: 25,
          page: 1,
          limit: 10,
          totalPages: 3,
        },
      },
    },
  ];

  const modelSpecs = {
    chest: {
      name: 'Chest X-Ray Classifier',
      architecture: 'EfficientNetV2-B0',
      accuracy: '92.5%',
      sensitivity: '89.3%',
      specificity: '94.7%',
      trainingData: 'NIH Chest X-ray Dataset (112,120 images)',
      classes: ['Normal', 'Pneumonia', 'Cardiomegaly', 'Atelectasis', 'Pneumothorax', 'Pleural Effusion'],
      inputSize: '224x224 pixels',
      processingTime: '< 3 seconds',
    },
    brain: {
      name: 'Brain Scan Analyzer',
      architecture: 'ResNet-50',
      accuracy: '89.3%',
      sensitivity: '87.1%',
      specificity: '91.5%',
      trainingData: 'Multi-institutional brain imaging dataset',
      classes: ['Normal', 'Tumor', 'Hemorrhage', 'Edema', 'Stroke', 'Atrophy'],
      inputSize: '256x256 pixels',
      processingTime: '< 4 seconds',
    },
    dental: {
      name: 'Dental X-Ray Classifier',
      architecture: 'DenseNet-121',
      accuracy: '94.1%',
      sensitivity: '92.8%',
      specificity: '95.4%',
      trainingData: 'Dental radiograph dataset (15,000 images)',
      classes: ['Healthy', 'Caries', 'Periodontitis', 'Abscess', 'Root Canal', 'Impacted Tooth'],
      inputSize: '224x224 pixels',
      processingTime: '< 2 seconds',
    },
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Documentation
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Comprehensive guide to the MedImage AI platform, including model specifications, API documentation, and integration guides.
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} aria-label="documentation tabs">
          <Tab label="Platform Overview" />
          <Tab label="Model Specifications" />
          <Tab label="API Documentation" />
          <Tab label="Link Guide" />
        </Tabs>
      </Box>

      {/* Platform Overview */}
      <TabPanel value={activeTab} index={0}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  MedImage AI Platform Overview
                </Typography>
                
                <Typography variant="body1" paragraph>
                  MedImage AI is a comprehensive medical imaging analysis platform that leverages advanced deep learning 
                  models to assist healthcare professionals in the diagnosis and analysis of medical images. Our platform 
                  supports three primary analysis types: Chest X-rays, Brain scans, and Dental X-rays.
                </Typography>

                <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                  Key Features
                </Typography>
                
                <List>
                  {[
                    'State-of-the-art deep learning models for medical image analysis',
                    'HIPAA-compliant data handling and storage',
                    'Real-time processing with results in under 5 seconds',
                    'Comprehensive analysis reports with confidence scores',
                    'RESTful API for seamless integration',
                    'Web-based interface for healthcare professionals',
                    'Audit logging and result tracking',
                    'Multi-format image support (PNG, JPG, DICOM)',
                  ].map((feature, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <CheckCircle color="primary" />
                      </ListItemIcon>
                      <ListItemText primary={feature} />
                    </ListItem>
                  ))}
                </List>

                <Alert severity="info" sx={{ mt: 3 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Important Medical Disclaimer
                  </Typography>
                  <Typography variant="body2">
                    This AI-assisted analysis platform is designed to support healthcare professionals 
                    and should not replace clinical judgment. All results must be reviewed and validated 
                    by qualified medical personnel. The AI system provides preliminary analysis to assist 
                    in diagnosis but is not a substitute for professional medical evaluation.
                  </Typography>
                </Alert>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Platform Statistics
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                      <Typography variant="h4" color="primary">3</Typography>
                      <Typography variant="caption">Analysis Types</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                      <Typography variant="h4" color="success.main">92%</Typography>
                      <Typography variant="caption">Avg CheckCircle</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                      <Typography variant="h4" color="info.main">&lt;3s</Typography>
                      <Typography variant="caption">Process Time</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                      <Typography variant="h4" color="secondary.main">24/7</Typography>
                      <Typography variant="caption">Availability</Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            <Card sx={{ mt: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Supported Formats
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Chip label="PNG Images" variant="outlined" />
                  <Chip label="JPEG/JPG Images" variant="outlined" />
                  <Chip label="DICOM Files" variant="outlined" />
                  <Chip label="Max 50MB per file" variant="outlined" color="secondary" />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Model Specifications */}
      <TabPanel value={activeTab} index={1}>
        <Grid container spacing={3}>
          {Object.entries(modelSpecs).map(([key, spec]) => {
            const icons = {
              chest: LocalHospital,
              brain: Psychology,
              dental: MedicalServices,
            };
            const Icon = icons[key as keyof typeof icons];

            return (
              <Grid item xs={12} key={key}>
                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Icon sx={{ mr: 2 }} />
                      <Typography variant="h6">{spec.name}</Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={6}>
                        <Typography variant="subtitle1" gutterBottom>
                          Technical Specifications
                        </Typography>
                        <TableContainer component={Paper} variant="outlined">
                          <Table size="small">
                            <TableBody>
                              <TableRow>
                                <TableCell><strong>Architecture</strong></TableCell>
                                <TableCell>{spec.architecture}</TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell><strong>Input Size</strong></TableCell>
                                <TableCell>{spec.inputSize}</TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell><strong>Processing Time</strong></TableCell>
                                <TableCell>{spec.processingTime}</TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell><strong>Training Data</strong></TableCell>
                                <TableCell>{spec.trainingData}</TableCell>
                              </TableRow>
                            </TableBody>
                          </Table>
                        </TableContainer>
                      </Grid>
                      
                      <Grid item xs={12} md={6}>
                        <Typography variant="subtitle1" gutterBottom>
                          Performance Metrics
                        </Typography>
                        <Grid container spacing={2}>
                          <Grid item xs={4}>
                            <Paper sx={{ p: 2, textAlign: 'center' }}>
                              <Typography variant="h5" color="primary">{spec.accuracy}</Typography>
                              <Typography variant="caption">CheckCircle</Typography>
                            </Paper>
                          </Grid>
                          <Grid item xs={4}>
                            <Paper sx={{ p: 2, textAlign: 'center' }}>
                              <Typography variant="h5" color="success.main">{spec.sensitivity}</Typography>
                              <Typography variant="caption">Sensitivity</Typography>
                            </Paper>
                          </Grid>
                          <Grid item xs={4}>
                            <Paper sx={{ p: 2, textAlign: 'center' }}>
                              <Typography variant="h5" color="info.main">{spec.specificity}</Typography>
                              <Typography variant="caption">Specificity</Typography>
                            </Paper>
                          </Grid>
                        </Grid>

                        <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
                          Detectable Classes
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {spec.classes.map((className, index) => (
                            <Chip key={index} label={className} size="small" variant="outlined" />
                          ))}
                        </Box>
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Grid>
            );
          })}
        </Grid>
      </TabPanel>

      {/* API Documentation */}
      <TabPanel value={activeTab} index={2}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  RESTful API Documentation
                </Typography>
                <Typography variant="body1" paragraph>
                  Our API provides programmatic access to all platform features. All endpoints require 
                  authentication via JWT tokens.
                </Typography>

                <Alert severity="info" sx={{ mb: 3 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Base URL
                  </Typography>
                  <Typography variant="body2" component="code">
                    https://api.medimage-ai.com/v1
                  </Typography>
                </Alert>
              </CardContent>
            </Card>
          </Grid>

          {apiEndpoints.map((endpoint, index) => (
            <Grid item xs={12} key={index}>
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Chip 
                      label={endpoint.method} 
                      color={endpoint.method === 'GET' ? 'info' : 'primary'}
                      size="small"
                    />
                    <Typography variant="h6" component="code">
                      {endpoint.path}
                    </Typography>
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body1" paragraph>
                    {endpoint.description}
                  </Typography>

                  <Typography variant="subtitle1" gutterBottom>
                    Parameters
                  </Typography>
                  <TableContainer component={Paper} variant="outlined" sx={{ mb: 3 }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell><strong>Name</strong></TableCell>
                          <TableCell><strong>Type</strong></TableCell>
                          <TableCell><strong>Required</strong></TableCell>
                          <TableCell><strong>Description</strong></TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {endpoint.parameters.map((param, paramIndex) => (
                          <TableRow key={paramIndex}>
                            <TableCell component="code">{param.name}</TableCell>
                            <TableCell>{param.type}</TableCell>
                            <TableCell>
                              <Chip 
                                label={param.required ? 'Yes' : 'No'} 
                                color={param.required ? 'error' : 'default'}
                                size="small"
                              />
                            </TableCell>
                            <TableCell>{param.description}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  <Typography variant="subtitle1" gutterBottom>
                    Example Response
                  </Typography>
                  <Paper sx={{ p: 2, bgcolor: 'grey.100' }}>
                    <Typography variant="body2" component="pre" sx={{ whiteSpace: 'pre-wrap' }}>
                      {JSON.stringify(endpoint.response, null, 2)}
                    </Typography>
                  </Paper>
                </AccordionDetails>
              </Accordion>
            </Grid>
          ))}

          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Authentication
                </Typography>
                <Typography variant="body1" paragraph>
                  All API requests (except login) must include an Authorization header with a valid JWT token:
                </Typography>
                <Paper sx={{ p: 2, bgcolor: 'grey.100' }}>
                  <Typography variant="body2" component="code">
                    Authorization: Bearer your_jwt_token_here
                  </Typography>
                </Paper>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Link Guide */}
      <TabPanel value={activeTab} index={3}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Link Guide
                </Typography>
                
                <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                  Getting Started
                </Typography>
                <Typography variant="body1" paragraph>
                  Follow these steps to integrate MedImage AI into your healthcare system:
                </Typography>

                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="h6">1. Account Setup</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body1" paragraph>
                      Contact our team to set up your institutional account and receive API credentials.
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemText primary="Request API access from your account manager" />
                      </ListItem>
                      <ListItem>
                        <ListItemText primary="Receive your API key and documentation" />
                      </ListItem>
                      <ListItem>
                        <ListItemText primary="Complete security and compliance review" />
                      </ListItem>
                    </List>
                  </AccordionDetails>
                </Accordion>

                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="h6">2. Technical Link</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body1" paragraph>
                      Implement the API calls in your existing system:
                    </Typography>
                    <Paper sx={{ p: 2, bgcolor: 'grey.100', mb: 2 }}>
                      <Typography variant="body2" component="pre">
{`// Example JavaScript integration
const uploadImage = async (imageFile, analysisType) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  formData.append('type', analysisType);

  const response = await fetch('/api/analysis/upload', {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${token}\`
    },
    body: formData
  });

  return await response.json();
};`}
                      </Typography>
                    </Paper>
                  </AccordionDetails>
                </Accordion>

                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="h6">3. Testing & Validation</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body1" paragraph>
                      Thoroughly test the integration in your staging environment:
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemText primary="Test with sample medical images" />
                      </ListItem>
                      <ListItem>
                        <ListItemText primary="Validate response parsing and error handling" />
                      </ListItem>
                      <ListItem>
                        <ListItemText primary="Verify HIPAA compliance measures" />
                      </ListItem>
                      <ListItem>
                        <ListItemText primary="Performance testing with expected load" />
                      </ListItem>
                    </List>
                  </AccordionDetails>
                </Accordion>

                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="h6">4. Production Deployment</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body1" paragraph>
                      Deploy to production with proper monitoring and logging:
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemText primary="Configure production API endpoints" />
                      </ListItem>
                      <ListItem>
                        <ListItemText primary="Set up monitoring and alerting" />
                      </ListItem>
                      <ListItem>
                        <ListItemText primary="Train staff on new AI-assisted workflows" />
                      </ListItem>
                      <ListItem>
                        <ListItemText primary="Establish feedback and support channels" />
                      </ListItem>
                    </List>
                  </AccordionDetails>
                </Accordion>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Link Benefits
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <Speed color="primary" />
                    </ListItemIcon>
                    <ListItemText primary="Faster Diagnosis" secondary="Reduce analysis time by up to 80%" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="success" />
                    </ListItemIcon>
                    <ListItemText primary="Improved CheckCircle" secondary="AI-assisted analysis with 90%+ accuracy" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <Link color="info" />
                    </ListItemIcon>
                    <ListItemText primary="Seamless Link" secondary="Works with existing PACS systems" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <Security color="warning" />
                    </ListItemIcon>
                    <ListItemText primary="HIPAA Compliant" secondary="Enterprise-grade security and privacy" />
                  </ListItem>
                </List>
              </CardContent>
            </Card>

            <Card sx={{ mt: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Support & Resources
                </Typography>
                <Button variant="outlined" fullWidth sx={{ mb: 1 }}>
                  API Reference
                </Button>
                <Button variant="outlined" fullWidth sx={{ mb: 1 }}>
                  Code Examples
                </Button>
                <Button variant="outlined" fullWidth sx={{ mb: 1 }}>
                  Technical Support
                </Button>
                <Button variant="contained" fullWidth>
                  Contact Link Team
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>
    </Box>
  );
};

export default DocumentationPage;