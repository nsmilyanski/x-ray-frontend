/**
 * Simple Node.js script to test API configuration
 * Run with: node test-api-config.js
 */

const https = require('https');
const http = require('http');

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

function makeRequest(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    
    const req = client.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          data: data,
          url: url
        });
      });
    });
    
    req.on('error', (err) => {
      reject({
        error: err.message,
        url: url
      });
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      reject({
        error: 'Request timeout',
        url: url
      });
    });
  });
}

async function testEndpoints() {
  console.log('🔍 Testing API Configuration...');
  console.log(`Base URL: ${API_BASE_URL}`);
  console.log('');

  const endpoints = [
    '/health',
    '/analysis/types',
    '/auth/me'
  ];

  for (const endpoint of endpoints) {
    const fullUrl = `${API_BASE_URL}${endpoint}`;
    try {
      console.log(`Testing: ${endpoint}`);
      const result = await makeRequest(fullUrl);
      
      if (result.status >= 200 && result.status < 300) {
        console.log(`✅ ${endpoint} - OK (${result.status})`);
      } else if (result.status === 401 || result.status === 403) {
        console.log(`🔒 ${endpoint} - Auth required (${result.status})`);
      } else {
        console.log(`❌ ${endpoint} - Error (${result.status})`);
      }
    } catch (error) {
      console.log(`❌ ${endpoint} - Failed: ${error.error}`);
    }
    console.log('');
  }
  
  console.log('📋 Configuration Summary:');
  console.log(`- Frontend will connect to: ${API_BASE_URL}`);
  console.log('- Make sure the Quarkus backend is running on the correct port');
  console.log('- Check that CORS is properly configured in the backend');
  console.log('- Ensure all endpoints return the expected JSON format:');
  console.log('  { "success": boolean, "data": any, "message": string }');
}

testEndpoints().catch(console.error);