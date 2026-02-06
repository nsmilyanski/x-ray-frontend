import React, { useCallback, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  LinearProgress,
  Alert,
  Chip,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Grid,
} from '@mui/material';
import {
  CloudUpload,
  Delete,
  FilePresent,
  CheckCircle,
  Error,
  Schedule,
} from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';
import { UploadFile, AnalysisType } from '../../types';
import { analysisService } from '../../services/analysisService';

interface ImageUploadProps {
  analysisType: AnalysisType;
  onAnalysisComplete?: (result: any) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ 
  analysisType, 
  onAnalysisComplete 
}) => {
  const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadFile[] = acceptedFiles.map(file => ({
      file,
      id: `${file.name}-${Date.now()}`,
      progress: 0,
      status: 'pending',
    }));

    setUploadFiles(prev => [...prev, ...newFiles]);
  }, []);

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragReject,
    fileRejections,
  } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.dicom'],
    },
    maxSize: 50 * 1024 * 1024, // 50MB
    multiple: true,
  });

  const removeFile = (id: string) => {
    setUploadFiles(prev => prev.filter(file => file.id !== id));
  };

  const processFile = async (uploadFile: UploadFile) => {
    try {
      // Update file status to uploading
      setUploadFiles(prev =>
        prev.map(file =>
          file.id === uploadFile.id
            ? { ...file, status: 'uploading', progress: 10 }
            : file
        )
      );

      // Simulate upload progress
      for (let progress = 20; progress <= 100; progress += 20) {
        await new Promise(resolve => setTimeout(resolve, 300));
        setUploadFiles(prev =>
          prev.map(file =>
            file.id === uploadFile.id
              ? { ...file, progress }
              : file
          )
        );
      }

      // Change status to processing
      setUploadFiles(prev =>
        prev.map(file =>
          file.id === uploadFile.id
            ? { ...file, status: 'processing', progress: 100 }
            : file
        )
      );

      // Perform analysis
      const result = await analysisService.uploadAndAnalyze(uploadFile.file, analysisType);

      // Update file with result
      setUploadFiles(prev =>
        prev.map(file =>
          file.id === uploadFile.id
            ? { ...file, status: 'completed', result }
            : file
        )
      );

      if (onAnalysisComplete) {
        onAnalysisComplete(result);
      }

    } catch (error: unknown) {
      console.error('Upload error:', error);
      const errorMessage = (error as Error)?.message || 'Upload failed';
      setUploadFiles(prev =>
        prev.map(file =>
          file.id === uploadFile.id
            ? { 
                ...file, 
                status: 'error', 
                error: errorMessage
              }
            : file
        )
      );
    }
  };

  const processAllFiles = async () => {
    setIsUploading(true);
    const pendingFiles = uploadFiles.filter(file => file.status === 'pending');

    try {
      // Process files sequentially for better UX
      for (const file of pendingFiles) {
        await processFile(file);
      }
    } finally {
      setIsUploading(false);
    }
  };

  const getStatusIcon = (status: UploadFile['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle color="success" />;
      case 'uploading':
      case 'processing':
        return <Schedule color="warning" />;
      case 'error':
        return <Error color="error" />;
      default:
        return <FilePresent color="action" />;
    }
  };

  const getStatusColor = (status: UploadFile['status']) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'uploading':
      case 'processing':
        return 'warning';
      case 'error':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: UploadFile['status']) => {
    switch (status) {
      case 'pending':
        return 'Ready to upload';
      case 'uploading':
        return 'Uploading...';
      case 'processing':
        return 'Analyzing...';
      case 'completed':
        return 'Analysis complete';
      case 'error':
        return 'Failed';
      default:
        return 'Unknown';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const analysisTypeLabels = {
    chest: 'Chest X-Ray',
    brain: 'Brain Scan',
    dental: 'Dental X-Ray',
  };

  return (
    <Box>
      {/* Upload Area */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box
            {...getRootProps()}
            sx={{
              border: 2,
              borderColor: isDragActive ? 'primary.main' : 'divider',
              borderStyle: isDragReject ? 'solid' : 'dashed',
              borderRadius: 2,
              p: 4,
              textAlign: 'center',
              cursor: 'pointer',
              backgroundColor: isDragActive ? 'action.hover' : 'background.paper',
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                backgroundColor: 'action.hover',
                borderColor: 'primary.main',
              },
            }}
          >
            <input {...getInputProps()} />
            <CloudUpload sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
            
            <Typography variant="h6" gutterBottom>
              Upload {analysisTypeLabels[analysisType]} Images
            </Typography>
            
            {isDragActive ? (
              <Typography variant="body2" color="primary">
                Drop the files here...
              </Typography>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Drag & drop images here, or click to select files
              </Typography>
            )}
            
            <Box sx={{ mt: 2 }}>
              <Chip label="PNG, JPG, JPEG, DICOM" size="small" variant="outlined" sx={{ mr: 1 }} />
              <Chip label="Max 50MB per file" size="small" variant="outlined" />
            </Box>
          </Box>

          {/* File Rejections */}
          {fileRejections.length > 0 && (
            <Alert severity="error" sx={{ mt: 2 }}>
              <Typography variant="subtitle2" gutterBottom>
                Some files were rejected:
              </Typography>
              {fileRejections.map(({ file, errors }) => (
                <Typography key={file.name} variant="body2">
                  {file.name}: {errors.map(e => e.message).join(', ')}
                </Typography>
              ))}
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* File List */}
      {uploadFiles.length > 0 && (
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">
                Files ({uploadFiles.length})
              </Typography>
              <Button
                variant="contained"
                onClick={processAllFiles}
                disabled={
                  isUploading ||
                  uploadFiles.every(file => file.status !== 'pending')
                }
                startIcon={<CloudUpload />}
              >
                Analyze All
              </Button>
            </Box>

            <List>
              {uploadFiles.map((uploadFile) => (
                <ListItem key={uploadFile.id} divider>
                  <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
                    {getStatusIcon(uploadFile.status)}
                  </Box>
                  
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="subtitle2">
                          {uploadFile.file.name}
                        </Typography>
                        <Chip 
                          label={getStatusText(uploadFile.status)} 
                          size="small" 
                          color={getStatusColor(uploadFile.status) as any}
                          variant="outlined"
                        />
                      </Box>
                    }
                    secondary={
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          {formatFileSize(uploadFile.file.size)}
                        </Typography>
                        
                        {uploadFile.status === 'uploading' || uploadFile.status === 'processing' ? (
                          <Box sx={{ mt: 1 }}>
                            <LinearProgress 
                              variant="determinate" 
                              value={uploadFile.progress} 
                              sx={{ height: 6, borderRadius: 3 }}
                            />
                            <Typography variant="caption" color="text.secondary">
                              {uploadFile.progress}%
                            </Typography>
                          </Box>
                        ) : null}
                        
                        {uploadFile.error && (
                          <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                            {uploadFile.error}
                          </Typography>
                        )}
                        
                        {uploadFile.result && (
                          <Box sx={{ mt: 1 }}>
                            <Typography variant="body2" color="success.main">
                              Analysis complete: {uploadFile.result.predictions?.[0]?.label || 'Processing...'} 
                              {uploadFile.result.confidence ? `(${(uploadFile.result.confidence * 100).toFixed(1)}% confidence)` : ''}
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    }
                  />
                  
                  <ListItemSecondaryAction>
                    <IconButton
                      edge="end"
                      aria-label="delete"
                      onClick={() => removeFile(uploadFile.id)}
                      disabled={uploadFile.status === 'uploading' || uploadFile.status === 'processing'}
                    >
                      <Delete />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default ImageUpload;