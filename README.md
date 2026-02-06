# MedImage AI Frontend

A comprehensive React TypeScript frontend application for the X-ray classification platform, providing healthcare professionals with AI-powered medical imaging analysis capabilities.

## Features

### 🔐 Authentication System
- Secure login/signup with form validation
- Protected routes and session management
- Role-based access control (Doctor, Radiologist, Technician, Admin)
- Demo credentials available for testing

### 🏥 Medical Image Analysis
- **Chest X-Ray Analysis**: EfficientNetV2 model with 92.5% accuracy
- **Brain Scan Analysis**: ResNet-50 model for neurological conditions
- **Dental X-Ray Analysis**: DenseNet-121 for oral health assessment
- Real-time processing with results in under 3 seconds

### 📤 Image Upload & Processing
- Drag-and-drop file upload with progress tracking
- Support for PNG, JPG, JPEG, and DICOM formats
- Batch upload capabilities (max 50MB per file)
- Visual feedback and error handling

### 📊 Analysis Results
- Detailed confidence scores and predictions
- Visual result displays with severity indicators
- Clinical recommendations based on findings
- Download and sharing capabilities

### 📱 Responsive Design
- Mobile-first responsive design
- Dark/Light theme support with system preference detection
- Professional medical UI with Material-UI components
- Accessibility features (ARIA labels, keyboard navigation)

### 📈 Dashboard & Analytics
- Comprehensive dashboard with usage statistics
- Analysis history with filtering and search
- Recent activity tracking
- Performance metrics and insights

### 📚 Documentation
- Complete API documentation with examples
- Model specifications and technical details
- Integration guides for healthcare systems
- Interactive FAQ section

### ⚙️ User Management
- Profile management with role-based settings
- Notification preferences (Email, SMS, System)
- Security settings (2FA, session timeout)
- Activity logging and audit trails

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **UI Library**: Material-UI (MUI) with custom medical theme
- **State Management**: React Context API
- **Routing**: React Router DOM v6
- **File Upload**: React Dropzone
- **HTTP Client**: Axios
- **Build Tool**: Create React App
- **Styling**: Emotion (CSS-in-JS)

## Installation & Setup

### Prerequisites
- Node.js 16+ and npm
- Modern web browser

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd xray-frontend

# Install dependencies
npm install

# Start development server
npm start
```

The application will be available at `http://localhost:3000`

### Demo Credentials
- **Email**: doctor@example.com
- **Password**: password123

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── auth/           # Authentication components
│   ├── dashboard/      # Dashboard components
│   ├── upload/         # File upload components
│   ├── results/        # Analysis result components
│   ├── common/         # Shared components
│   └── layout/         # Layout components
├── pages/              # Page components
├── services/           # API service layers
├── hooks/              # Custom React hooks
├── context/            # React context providers
├── utils/              # Utility functions
├── styles/             # Theme and styling
└── types/              # TypeScript type definitions
```

## Available Scripts

In the project directory, you can run:

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production to the `build` folder

### `npm run eject`
**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## Key Components

### Authentication
- `Login.tsx` - Login form with validation
- `Signup.tsx` - Registration form with role selection
- `ProtectedRoute.tsx` - Route protection wrapper
- `AuthContext.tsx` - Authentication state management

### Main Features
- `Dashboard.tsx` - Main dashboard with analytics
- `AnalysisPage.tsx` - Image analysis interface
- `ImageUpload.tsx` - File upload component
- `AnalysisResult.tsx` - Results display component
- `HistoryPage.tsx` - Analysis history management

### Layout & Navigation
- `Layout.tsx` - Main application layout
- `ThemeContext.tsx` - Dark/Light theme management

## API Integration

The frontend is designed to work with a RESTful backend API. Mock services are implemented for development:

- `authService.ts` - Authentication API calls
- `analysisService.ts` - Medical image analysis API

### API Endpoints (Mock)
- `POST /api/auth/login` - User authentication
- `POST /api/auth/signup` - User registration
- `POST /api/analysis/upload` - Image upload and analysis
- `GET /api/analysis/results` - Fetch analysis history

## Medical Compliance

### HIPAA Compliance Features
- Secure data transmission simulation
- Audit logging interfaces
- PHI data handling guidelines
- Medical disclaimers and warnings

### Clinical Features
- Confidence score displays
- Severity indicators for findings
- Clinical recommendation system
- Medical professional workflows

## Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
Create a `.env` file for configuration:
```
REACT_APP_API_URL=https://your-api-endpoint.com
REACT_APP_ENVIRONMENT=production
```

## Medical Disclaimers

This AI-assisted analysis platform is designed to support healthcare professionals and should not replace clinical judgment. All results must be reviewed and validated by qualified medical personnel. The AI system provides preliminary analysis to assist in diagnosis but is not a substitute for professional medical evaluation.

## Support

For technical support or integration questions:
- Email: tech-support@medimage-ai.com
- Phone: +1 (555) 123-4567
- Documentation: Available in the app at `/docs`

---

**Note**: This is a frontend-only implementation with mock backend services. For production use, integrate with a proper backend API that handles medical data with appropriate security and compliance measures.
