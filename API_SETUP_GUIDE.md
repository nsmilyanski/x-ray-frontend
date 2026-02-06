# X-Ray Frontend API Configuration Guide

## ✅ Configuration Complete

The React frontend has been successfully configured to connect with the Quarkus backend running at `http://localhost:3001/api`.

## 🔧 Changes Made

### 1. Environment Configuration
- Created `.env` file with `REACT_APP_API_URL=http://localhost:3001/api`
- All services now use environment-based API URL configuration

### 2. Authentication Service Updates
- **File**: `src/services/authService.ts`
- Removed all mock data and replaced with real API calls
- Implemented proper error handling for wrapped API responses
- Added token-based authentication for all endpoints

### 3. Analysis Service Updates
- **File**: `src/services/analysisService.ts`
- Removed mock data and replaced with real API calls
- Updated pagination to use 'size' parameter (matching backend)
- Added new methods: `retryAnalysis()`, `getAnalysisTypes()`, `getStatistics()`
- Proper FormData handling for image uploads

### 4. API Utilities
- **File**: `src/utils/api.ts` - Generic API helper functions
- **File**: `src/utils/testConnection.ts` - Connection testing utilities
- **File**: `src/components/common/ApiStatus.tsx` - UI component for testing API connectivity

### 5. Type Definitions
- Updated `PaginatedResponse` interface to use 'size' instead of 'limit'
- All types now match the backend API response format

## 🚀 API Endpoints Configured

| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|----------------|
| POST | `/auth/login` | User login | No |
| POST | `/auth/signup` | User registration | No |
| GET | `/auth/me` | Get current user | Yes |
| POST | `/analysis/upload` | Upload and analyze image | Yes |
| GET | `/analysis/results` | Get analysis results (paginated) | Yes |
| GET | `/analysis/results/{id}` | Get specific analysis result | Yes |
| DELETE | `/analysis/results/{id}` | Delete analysis result | Yes |
| POST | `/analysis/results/{id}/retry` | Retry analysis | Yes |
| GET | `/analysis/types` | Get available analysis types | Yes |
| GET | `/analysis/statistics` | Get analysis statistics | Yes |

## 📋 Backend Requirements

The backend must return responses in this format:

```json
{
  "success": boolean,
  "data": any,
  "message": string,
  "error": string
}
```

## 🧪 Testing the Configuration

### Option 1: Use the Built-in Test Script
```bash
cd /home/nikola/python/xray-frontend
node test-api-config.js
```

### Option 2: Use the React Component
1. Start the React app: `npm start`
2. Add the `ApiStatus` component to any page to see real-time connection status

### Option 3: Manual Testing
```bash
# Test if backend is running
curl http://localhost:3001/api/health

# Test analysis types endpoint
curl -H "Authorization: Bearer your-token" http://localhost:3001/api/analysis/types
```

## 🔧 Starting the Applications

### 1. Start the Backend
Ensure your Quarkus backend is running on port 3001:
```bash
# In your backend directory
./mvnw quarkus:dev
```

### 2. Start the Frontend
```bash
cd /home/nikola/python/xray-frontend
npm start
```

The frontend will be available at `http://localhost:3000` and will automatically connect to the backend at `http://localhost:3001/api`.

## 🔒 CORS Configuration

Make sure your Quarkus backend has CORS properly configured. The backend should allow:
- Origin: `http://localhost:3000`
- Methods: `GET, POST, PUT, DELETE, OPTIONS`
- Headers: `Content-Type, Authorization`

## 🐛 Troubleshooting

### Connection Issues
1. Verify backend is running: `curl http://localhost:3001/api/health`
2. Check CORS configuration in backend
3. Ensure `.env` file is in the frontend root directory
4. Clear browser cache and restart React app

### Authentication Issues
1. Check token format and expiration
2. Verify Authorization header format: `Bearer <token>`
3. Ensure backend JWT validation is working

### Upload Issues
1. Check Content-Type headers (should be `multipart/form-data` for file uploads)
2. Verify file size limits
3. Check supported file formats (PNG, JPEG, DICOM)

## 📁 File Summary

### Modified Files:
- `/home/nikola/python/xray-frontend/.env` - Environment configuration
- `/home/nikola/python/xray-frontend/src/services/authService.ts` - Authentication API calls
- `/home/nikola/python/xray-frontend/src/services/analysisService.ts` - Analysis API calls
- `/home/nikola/python/xray-frontend/src/types/index.ts` - Updated type definitions

### New Files:
- `/home/nikola/python/xray-frontend/src/utils/api.ts` - API utilities
- `/home/nikola/python/xray-frontend/src/utils/testConnection.ts` - Connection testing
- `/home/nikola/python/xray-frontend/src/components/common/ApiStatus.tsx` - API status component
- `/home/nikola/python/xray-frontend/test-api-config.js` - Configuration test script

The frontend is now production-ready and properly configured to communicate with your Quarkus backend! 🎉