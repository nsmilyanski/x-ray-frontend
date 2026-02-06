/**
 * Utility to test the connection to the backend API
 */

import { checkApiHealth } from './api';

export async function testBackendConnection(): Promise<{
  isConnected: boolean;
  message: string;
  timestamp: string;
}> {
  const timestamp = new Date().toISOString();
  
  try {
    const isHealthy = await checkApiHealth();
    
    if (isHealthy) {
      return {
        isConnected: true,
        message: 'Backend API is accessible and responding',
        timestamp,
      };
    } else {
      return {
        isConnected: false,
        message: 'Backend API is not responding properly',
        timestamp,
      };
    }
  } catch (error) {
    return {
      isConnected: false,
      message: `Backend connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      timestamp,
    };
  }
}

/**
 * Test all main API endpoints
 */
export async function testApiEndpoints(): Promise<{
  endpoint: string;
  status: 'success' | 'error';
  message: string;
}[]> {
  const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
  
  const endpoints = [
    { path: '/health', method: 'GET', description: 'Health check' },
    { path: '/analysis/types', method: 'GET', description: 'Analysis types' },
    { path: '/auth/me', method: 'GET', description: 'Current user (requires auth)' },
  ];

  const results = [];

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(`${baseUrl}${endpoint.path}`, {
        method: endpoint.method,
        headers: endpoint.path === '/auth/me' ? { 'Authorization': 'Bearer test-token' } : {},
      });

      results.push({
        endpoint: `${endpoint.method} ${endpoint.path}`,
        status: response.ok ? 'success' as const : 'error' as const,
        message: response.ok 
          ? `${endpoint.description} - OK (${response.status})`
          : `${endpoint.description} - Failed (${response.status}: ${response.statusText})`,
      });
    } catch (error) {
      results.push({
        endpoint: `${endpoint.method} ${endpoint.path}`,
        status: 'error' as const,
        message: `${endpoint.description} - Connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      });
    }
  }

  return results;
}

export default {
  testBackendConnection,
  testApiEndpoints,
};