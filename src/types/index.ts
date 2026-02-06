// Core application types

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'doctor' | 'radiologist' | 'technician' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: User['role'];
}

// Analysis Types
export type AnalysisType = 'chest' | 'brain' | 'dental';

export interface AnalysisResult {
  id: string;
  type: AnalysisType;
  imageUrl: string;
  imageName: string;
  predictions: Prediction[];
  confidence: number;
  createdAt: string;
  userId: string;
  status: 'processing' | 'completed' | 'failed';
}

export interface Prediction {
  label: string;
  confidence: number;
  description: string;
  severity?: 'low' | 'medium' | 'high';
}

// Upload Types
export interface UploadFile {
  file: File;
  id: string;
  progress: number;
  status: 'pending' | 'uploading' | 'processing' | 'completed' | 'error';
  error?: string;
  result?: AnalysisResult;
}

// API Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  size: number;
  totalPages: number;
}

// Theme Types
export interface ThemeState {
  mode: 'light' | 'dark';
  toggleMode: () => void;
}

// Navigation Types
export interface NavigationItem {
  label: string;
  path: string;
  icon: React.ComponentType<any>;
  badge?: number;
  children?: NavigationItem[];
}

// Documentation Types
export interface DocumentationSection {
  id: string;
  title: string;
  content: string;
  subsections?: DocumentationSection[];
}

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  parameters?: ApiParameter[];
  requestBody?: object;
  responseExample?: object;
}

export interface ApiParameter {
  name: string;
  type: string;
  required: boolean;
  description: string;
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: any;
}

// Chart Types
export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string[];
    borderColor?: string[];
  }[];
}

// Settings Types
export interface UserSettings {
  theme: 'light' | 'dark' | 'auto';
  notifications: boolean;
  language: string;
  timezone: string;
  defaultAnalysisView: 'grid' | 'list';
}