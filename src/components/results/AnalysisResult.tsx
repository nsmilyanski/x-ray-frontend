import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  LinearProgress,
  Grid,
  Paper,
  Divider,
  Alert,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Avatar,
} from '@mui/material';
import {
  Download,
  Share,
  Print,
  Warning,
  CheckCircle,
  Error,
  Info,
} from '@mui/icons-material';
import { AnalysisResult as AnalysisResultType, Prediction } from '../../types';

interface AnalysisResultProps {
  result: AnalysisResultType;
  onDownload?: () => void;
  onShare?: () => void;
  onPrint?: () => void;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({
  result,
  onDownload,
  onShare,
  onPrint,
}) => {
  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'info';
      default:
        return 'default';
    }
  };

  const getSeverityIcon = (severity?: string) => {
    switch (severity) {
      case 'high':
        return <Error color="error" />;
      case 'medium':
        return <Warning color="warning" />;
      case 'low':
        return <Info color="info" />;
      default:
        return <CheckCircle color="success" />;
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'success';
    if (confidence >= 0.6) return 'warning';
    return 'error';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const analysisTypeLabels = {
    chest: 'Chest X-Ray Analysis',
    brain: 'Brain Scan Analysis',
    dental: 'Dental X-Ray Analysis',
  };

  const getRecommendations = (predictions: Prediction[] | null | undefined) => {
    const safePredictions = predictions || [];
    const highSeverityFindings = safePredictions.filter(p => p.severity === 'high' && p.confidence > 0.5);
    const mediumSeverityFindings = safePredictions.filter(p => p.severity === 'medium' && p.confidence > 0.3);

    const recommendations = [];

    if (highSeverityFindings.length > 0) {
      recommendations.push({
        type: 'urgent',
        message: 'Urgent medical attention recommended due to high-severity findings.',
        icon: <Error color="error" />,
      });
    } else if (mediumSeverityFindings.length > 0) {
      recommendations.push({
        type: 'follow-up',
        message: 'Follow-up examination recommended within 1-2 weeks.',
        icon: <Warning color="warning" />,
      });
    } else {
      recommendations.push({
        type: 'routine',
        message: 'Continue routine monitoring as per standard protocol.',
        icon: <CheckCircle color="success" />,
      });
    }

    return recommendations;
  };

  const recommendations = getRecommendations(result.predictions);

  return (
    <Box>
      {/* Header */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h5" gutterBottom>
                {analysisTypeLabels[result.type]}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Analysis ID: {result.id}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Created: {formatDate(result.createdAt)}
              </Typography>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', gap: 1, justifyContent: { xs: 'flex-start', md: 'flex-end' } }}>
                <Button
                  variant="outlined"
                  startIcon={<Download />}
                  onClick={onDownload}
                  size="small"
                >
                  Download
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Share />}
                  onClick={onShare}
                  size="small"
                >
                  Share
                </Button>
                <IconButton onClick={onPrint} size="small">
                  <Print />
                </IconButton>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        {/* Image Display */}
        <Grid xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Medical Image
              </Typography>
              <Box
                component="img"
                src={result.imageUrl}
                alt={result.imageName}
                sx={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: 400,
                  objectFit: 'contain',
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 1,
                }}
              />
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Filename: {result.imageName}
                </Typography>
                <Chip 
                  label={`Overall Confidence: ${result.confidence ? (result.confidence * 100).toFixed(1) : 'N/A'}%`}
                  color={getConfidenceColor(result.confidence || 0) as any}
                  size="small"
                  sx={{ mt: 1 }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Analysis Results */}
        <Grid xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Analysis Results
              </Typography>
              
              <List>
                {(result.predictions || []).map((prediction, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <Avatar sx={{ mr: 2, bgcolor: 'background.paper' }}>
                      {getSeverityIcon(prediction.severity)}
                    </Avatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="subtitle1">
                            {prediction.label}
                          </Typography>
                          <Chip
                            label={`${(prediction.confidence * 100).toFixed(1)}%`}
                            size="small"
                            color={getConfidenceColor(prediction.confidence) as any}
                            variant="outlined"
                          />
                          {prediction.severity && (
                            <Chip
                              label={prediction.severity}
                              size="small"
                              color={getSeverityColor(prediction.severity) as any}
                              variant="filled"
                            />
                          )}
                        </Box>
                      }
                      secondary={
                        <Box sx={{ mt: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            {prediction.description}
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={prediction.confidence * 100}
                            color={getConfidenceColor(prediction.confidence) as any}
                            sx={{ mt: 1, height: 6, borderRadius: 3 }}
                          />
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recommendations */}
        <Grid xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Clinical Recommendations
              </Typography>
              
              {recommendations.map((rec, index) => (
                <Alert
                  key={index}
                  severity={
                    rec.type === 'urgent' ? 'error' :
                    rec.type === 'follow-up' ? 'warning' : 'success'
                  }
                  icon={rec.icon}
                  sx={{ mb: index < recommendations.length - 1 ? 2 : 0 }}
                >
                  {rec.message}
                </Alert>
              ))}

              <Divider sx={{ my: 2 }} />

              <Paper sx={{ p: 2, bgcolor: 'background.default' }}>
                <Typography variant="subtitle2" gutterBottom>
                  Important Disclaimer
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  This AI-assisted analysis is intended for healthcare professionals and should not replace 
                  clinical judgment. All results must be reviewed and validated by qualified medical personnel. 
                  The AI system provides preliminary analysis to assist in diagnosis but is not a substitute 
                  for professional medical evaluation.
                </Typography>
              </Paper>
            </CardContent>
          </Card>
        </Grid>

        {/* Technical Details */}
        <Grid xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Technical Details
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" color="primary">
                      {result.predictions?.length || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Classifications
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" color="success.main">
                      {result.confidence ? (result.confidence * 100).toFixed(1) : 'N/A'}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Confidence
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" color="info.main">
                      {result.type === 'chest' ? 'EfficientNetV2' : 'CNN'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Model Type
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" color="secondary.main">
                      &lt;3s
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Processing Time
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalysisResult;