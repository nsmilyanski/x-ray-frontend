import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  CircularProgress,
  Chip,
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { testBackendConnection, testApiEndpoints } from '../../utils/testConnection';

interface ConnectionStatus {
  isConnected: boolean;
  message: string;
  timestamp: string;
}

interface EndpointResult {
  endpoint: string;
  status: 'success' | 'error';
  message: string;
}

const ApiStatus: React.FC = () => {
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus | null>(null);
  const [endpointResults, setEndpointResults] = useState<EndpointResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const testConnection = async () => {
    setIsLoading(true);
    try {
      const [connectionResult, endpointResults] = await Promise.all([
        testBackendConnection(),
        testApiEndpoints(),
      ]);
      
      setConnectionStatus(connectionResult);
      setEndpointResults(endpointResults);
    } catch (error) {
      setConnectionStatus({
        isConnected: false,
        message: `Test failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: new Date().toISOString(),
      });
      setEndpointResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    testConnection();
  }, []);

  return (
    <Card>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">API Connection Status</Typography>
          <Button
            variant="outlined"
            startIcon={isLoading ? <CircularProgress size={16} /> : <RefreshIcon />}
            onClick={testConnection}
            disabled={isLoading}
          >
            {isLoading ? 'Testing...' : 'Test Connection'}
          </Button>
        </Box>

        {connectionStatus && (
          <Box mb={2}>
            <Alert 
              severity={connectionStatus.isConnected ? 'success' : 'error'}
              icon={connectionStatus.isConnected ? <CheckCircleIcon /> : <ErrorIcon />}
            >
              <Typography variant="body2">
                {connectionStatus.message}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Last tested: {new Date(connectionStatus.timestamp).toLocaleString()}
              </Typography>
            </Alert>
          </Box>
        )}

        {endpointResults.length > 0 && (
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Endpoint Tests
            </Typography>
            <List dense>
              {endpointResults.map((result, index) => (
                <ListItem key={index}>
                  <ListItemIcon>
                    {result.status === 'success' ? (
                      <CheckCircleIcon color="success" />
                    ) : (
                      <ErrorIcon color="error" />
                    )}
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="body2" fontFamily="monospace">
                          {result.endpoint}
                        </Typography>
                        <Chip
                          label={result.status}
                          size="small"
                          color={result.status === 'success' ? 'success' : 'error'}
                        />
                      </Box>
                    }
                    secondary={result.message}
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        )}

        <Box mt={2}>
          <Typography variant="caption" color="text.secondary">
            Backend URL: {process.env.REACT_APP_API_URL || 'http://localhost:3001/api'}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ApiStatus;