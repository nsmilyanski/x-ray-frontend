import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  IconButton,
  Avatar,
  Menu,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Pagination,
  LinearProgress,
} from '@mui/material';
import {
  FilterList,
  Search,
  MoreVert,
  Download,
  Delete,
  Visibility,
  LocalHospital,
  Psychology,
  MedicalServices,
  CheckCircle,
  Schedule,
  Error,
} from '@mui/icons-material';
import { AnalysisResult, AnalysisType } from '../types';
import { analysisService } from '../services/analysisService';
import AnalysisResultComponent from '../components/results/AnalysisResult';

const HistoryPage: React.FC = () => {
  const [analyses, setAnalyses] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<AnalysisType | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedAnalysis, setSelectedAnalysis] = useState<AnalysisResult | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [analysisToDelete, setAnalysisToDelete] = useState<string | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [menuAnalysisId, setMenuAnalysisId] = useState<string | null>(null);

  const pageSize = 9;

  useEffect(() => {
    fetchAnalyses();
  }, [page, filterType]);

  const fetchAnalyses = async () => {
    try {
      setLoading(true);
      const response = await analysisService.getAnalysisResults(
        filterType === 'all' ? undefined : filterType,
        page,
        pageSize
      );
      setAnalyses(response.data || []);
      setTotalPages(response.totalPages || 1);
    } catch (error) {
      console.error('Error fetching analyses:', error);
      setAnalyses([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleTypeFilter = (event: any) => {
    setFilterType(event.target.value);
    setPage(1);
  };

  const handleStatusFilter = (event: any) => {
    setFilterStatus(event.target.value);
  };

  const handlePageChange = (event: React.ChangeEvent<unknown>, newPage: number) => {
    setPage(newPage);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, analysisId: string) => {
    setAnchorEl(event.currentTarget);
    setMenuAnalysisId(analysisId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuAnalysisId(null);
  };

  const handleView = (analysis: AnalysisResult) => {
    setSelectedAnalysis(analysis);
    setViewDialogOpen(true);
    handleMenuClose();
  };

  const handleDownload = (analysisId: string) => {
    // Implementation for downloading analysis
    console.log('Downloading analysis:', analysisId);
    handleMenuClose();
  };

  const handleDeleteClick = (analysisId: string) => {
    setAnalysisToDelete(analysisId);
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const handleDeleteConfirm = async () => {
    if (analysisToDelete) {
      try {
        await analysisService.deleteAnalysisResult(analysisToDelete);
        setAnalyses(prev => prev.filter(a => a.id !== analysisToDelete));
        setDeleteDialogOpen(false);
        setAnalysisToDelete(null);
      } catch (error) {
        console.error('Error deleting analysis:', error);
      }
    }
  };

  const getTypeIcon = (type: AnalysisType) => {
    switch (type) {
      case 'chest':
        return <LocalHospital />;
      case 'brain':
        return <Psychology />;
      case 'dental':
        return <MedicalServices />;
    }
  };

  const getTypeColor = (type: AnalysisType) => {
    switch (type) {
      case 'chest':
        return '#1976d2';
      case 'brain':
        return '#9c27b0';
      case 'dental':
        return '#2e7d32';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle color="success" />;
      case 'processing':
        return <Schedule color="warning" />;
      case 'failed':
        return <Error color="error" />;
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
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const filteredAnalyses = (analyses || []).filter(analysis => {
    const matchesSearch = analysis.imageName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         analysis.predictions?.[0]?.label?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || analysis.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Analysis History
      </Typography>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                placeholder="Search analyses..."
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            </Grid>
            
            <Grid item xs={12} sm={3} md={2}>
              <FormControl fullWidth>
                <InputLabel>Type</InputLabel>
                <Select
                  value={filterType}
                  label="Type"
                  onChange={handleTypeFilter}
                >
                  <MenuItem value="all">All Types</MenuItem>
                  <MenuItem value="chest">Chest X-Ray</MenuItem>
                  <MenuItem value="brain">Brain Scan</MenuItem>
                  <MenuItem value="dental">Dental X-Ray</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} sm={3} md={2}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={filterStatus}
                  label="Status"
                  onChange={handleStatusFilter}
                >
                  <MenuItem value="all">All Status</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="processing">Processing</MenuItem>
                  <MenuItem value="failed">Failed</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} sm={12} md={4}>
              <Button
                variant="outlined"
                startIcon={<FilterList />}
                onClick={() => {
                  setSearchTerm('');
                  setFilterType('all');
                  setFilterStatus('all');
                  setPage(1);
                }}
              >
                Clear Filters
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Loading */}
      {loading && <LinearProgress sx={{ mb: 3 }} />}

      {/* Results */}
      {!loading && filteredAnalyses.length === 0 ? (
        <Alert severity="info">
          No analyses found. {searchTerm || filterType !== 'all' || filterStatus !== 'all' 
            ? 'Try adjusting your filters.' 
            : 'Start by uploading an image for analysis.'}
        </Alert>
      ) : (
        <>
          <Grid container spacing={3}>
            {filteredAnalyses.map((analysis) => (
              <Grid item xs={12} sm={6} md={4} key={analysis.id}>
                <Card 
                  sx={{ 
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: 4,
                    },
                  }}
                >
                  <CardContent sx={{ flexGrow: 1 }}>
                    {/* Header */}
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar 
                          sx={{ 
                            bgcolor: getTypeColor(analysis.type), 
                            mr: 1.5,
                            width: 32,
                            height: 32,
                          }}
                        >
                          {getTypeIcon(analysis.type)}
                        </Avatar>
                        <Box>
                          <Chip 
                            label={analysis.type} 
                            size="small" 
                            sx={{ 
                              bgcolor: getTypeColor(analysis.type),
                              color: 'white',
                              mb: 0.5,
                            }}
                          />
                          <Typography variant="caption" display="block" color="text.secondary">
                            {formatDate(analysis.createdAt)}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <IconButton
                        size="small"
                        onClick={(e) => handleMenuOpen(e, analysis.id)}
                      >
                        <MoreVert />
                      </IconButton>
                    </Box>

                    {/* Image */}
                    <Box
                      component="img"
                      src={analysis.imageUrl}
                      alt={analysis.imageName}
                      sx={{
                        width: '100%',
                        height: 150,
                        objectFit: 'cover',
                        borderRadius: 1,
                        mb: 2,
                        border: 1,
                        borderColor: 'divider',
                      }}
                    />

                    {/* Details */}
                    <Typography variant="subtitle2" gutterBottom noWrap>
                      {analysis.imageName}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      {getStatusIcon(analysis.status)}
                      <Chip
                        label={analysis.status}
                        size="small"
                        color={getStatusColor(analysis.status) as any}
                        variant="outlined"
                      />
                    </Box>

                    {analysis.predictions?.length > 0 && (
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Top Result:
                        </Typography>
                        <Typography variant="body2" fontWeight="medium">
                          {analysis.predictions[0]?.label || 'Processing...'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {analysis.confidence ? `${(analysis.confidence * 100).toFixed(1)}% confidence` : 'Calculating...'}
                        </Typography>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
                size="large"
              />
            </Box>
          )}
        </>
      )}

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => {
          const analysis = analyses.find(a => a.id === menuAnalysisId);
          if (analysis) handleView(analysis);
        }}>
          <Visibility sx={{ mr: 1 }} />
          View Details
        </MenuItem>
        <MenuItem onClick={() => menuAnalysisId && handleDownload(menuAnalysisId)}>
          <Download sx={{ mr: 1 }} />
          Download
        </MenuItem>
        <MenuItem onClick={() => menuAnalysisId && handleDeleteClick(menuAnalysisId)}>
          <Delete sx={{ mr: 1 }} />
          Delete
        </MenuItem>
      </Menu>

      {/* View Dialog */}
      <Dialog 
        open={viewDialogOpen} 
        onClose={() => setViewDialogOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>
          Analysis Details
        </DialogTitle>
        <DialogContent>
          {selectedAnalysis && (
            <AnalysisResultComponent result={selectedAnalysis} />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this analysis? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HistoryPage;