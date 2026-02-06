import React, { useState } from 'react';
import {
  Box,
  Typography,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Button,
  Card,
  CardContent,
  Alert,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Upload,
  Analytics,
  Assessment,
  CheckCircle,
  LocalHospital,
  Psychology,
  MedicalServices,
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { AnalysisType, AnalysisResult as AnalysisResultType } from '../types';
import ImageUpload from '../components/upload/ImageUpload';
import AnalysisResult from '../components/results/AnalysisResult';

const AnalysisPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResultType | null>(null);

  const analysisType = type as AnalysisType;

  const analysisConfig = {
    chest: {
      title: 'Chest X-Ray Analysis',
      description: 'Advanced deep learning analysis for chest radiographs using EfficientNetV2 architecture',
      icon: LocalHospital,
      color: '#1976d2',
      conditions: [
        'Pneumonia - Inflammation of lung tissue',
        'Cardiomegaly - Enlarged heart',
        'Atelectasis - Lung collapse',
        'Pneumothorax - Air in pleural space',
        'Pleural Effusion - Fluid in pleural space',
        'Normal - No significant findings',
      ],
      modelInfo: {
        architecture: 'EfficientNetV2-B0',
        accuracy: '92.5%',
        trainingData: 'NIH Chest X-ray Dataset (112,120 images)',
        classes: 15,
      },
    },
    brain: {
      title: 'Brain Scan Analysis',
      description: 'Comprehensive analysis of brain MRI and CT scans for neurological conditions',
      icon: Psychology,
      color: '#9c27b0',
      conditions: [
        'Brain Tumor - Abnormal tissue growth',
        'Hemorrhage - Brain bleeding',
        'Edema - Brain swelling',
        'Stroke - Cerebrovascular accident',
        'Atrophy - Brain tissue loss',
        'Normal - No abnormalities detected',
      ],
      modelInfo: {
        architecture: 'ResNet-50',
        accuracy: '89.3%',
        trainingData: 'Multi-institutional brain imaging dataset',
        classes: 6,
      },
    },
    dental: {
      title: 'Dental X-Ray Analysis',
      description: 'Automated detection of dental pathologies and oral health assessment',
      icon: MedicalServices,
      color: '#2e7d32',
      conditions: [
        'Caries - Tooth decay',
        'Periodontitis - Gum disease',
        'Abscess - Dental infection',
        'Root Canal - Nerve damage',
        'Impacted Tooth - Blocked eruption',
        'Healthy - No dental issues',
      ],
      modelInfo: {
        architecture: 'DenseNet-121',
        accuracy: '94.1%',
        trainingData: 'Dental radiograph dataset (15,000 images)',
        classes: 6,
      },
    },
  };

  const config = analysisConfig[analysisType];
  const Icon = config.icon;

  if (!config) {
    return (
      <Alert severity="error">
        Invalid analysis type. Please select a valid analysis option.
      </Alert>
    );
  }

  const steps = [
    {
      label: 'Upload Image',
      description: 'Upload your medical images for analysis',
      icon: Upload,
    },
    {
      label: 'AI Processing',
      description: 'Our AI model analyzes your image',
      icon: Analytics,
    },
    {
      label: 'View Results',
      description: 'Review the analysis results and recommendations',
      icon: Assessment,
    },
  ];

  const handleAnalysisComplete = (result: AnalysisResultType) => {
    setAnalysisResult(result);
    setActiveStep(2);
  };

  const handleReset = () => {
    setActiveStep(0);
    setAnalysisResult(null);
  };

  const handleDownload = () => {
    // Implementation for downloading results
    console.log('Downloading results...');
  };

  const handleShare = () => {
    // Implementation for sharing results
    console.log('Sharing results...');
  };

  const handlePrint = () => {
    // Implementation for printing results
    window.print();
  };

  return (
    <Box>
      {/* Header */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3} alignItems="center">
            <Grid item>
              <Icon sx={{ fontSize: 48, color: config.color }} />
            </Grid>
            <Grid item xs>
              <Typography variant="h4" gutterBottom>
                {config.title}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {config.description}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        {/* Main Content */}
        <Grid item xs={12} lg={8}>
          {/* Progress Stepper */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Stepper activeStep={activeStep} orientation="vertical">
                {steps.map((step, index) => {
                  const StepIcon = step.icon;
                  return (
                    <Step key={step.label}>
                      <StepLabel
                        StepIconComponent={() => (
                          <StepIcon 
                            color={activeStep >= index ? "primary" : "disabled"} 
                            sx={{ fontSize: 24 }}
                          />
                        )}
                      >
                        <Typography variant="h6">{step.label}</Typography>
                      </StepLabel>
                      <StepContent>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {step.description}
                        </Typography>
                        
                        {index === 0 && (
                          <ImageUpload
                            analysisType={analysisType}
                            onAnalysisComplete={handleAnalysisComplete}
                          />
                        )}
                        
                        {index === 1 && (
                          <Alert severity="info">
                            <Typography variant="body2">
                              Your image is being processed by our AI model. This typically takes 2-5 seconds.
                            </Typography>
                          </Alert>
                        )}
                        
                        {index === 2 && analysisResult && (
                          <AnalysisResult
                            result={analysisResult}
                            onDownload={handleDownload}
                            onShare={handleShare}
                            onPrint={handlePrint}
                          />
                        )}
                      </StepContent>
                    </Step>
                  );
                })}
              </Stepper>
              
              {activeStep === steps.length && (
                <Box sx={{ mt: 2 }}>
                  <Button onClick={handleReset} variant="outlined">
                    Analyze Another Image
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} lg={4}>
          {/* Model Information */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                AI Model Information
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Paper sx={{ p: 1.5, textAlign: 'center' }}>
                    <Typography variant="h6" color="primary">
                      {config.modelInfo.accuracy}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Accuracy
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 1.5, textAlign: 'center' }}>
                    <Typography variant="h6" color="secondary">
                      {config.modelInfo.classes}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Classes
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
              
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>Architecture:</strong> {config.modelInfo.architecture}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Training Data:</strong> {config.modelInfo.trainingData}
                </Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Detectable Conditions */}
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Detectable Conditions
              </Typography>
              
              <List dense>
                {config.conditions.map((condition, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemIcon>
                      <CheckCircle color="success" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText
                      primary={condition.split(' - ')[0]}
                      secondary={condition.split(' - ')[1]}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalysisPage;