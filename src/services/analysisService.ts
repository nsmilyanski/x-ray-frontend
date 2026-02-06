import { AnalysisResult, AnalysisType, PaginatedResponse, ApiResponse } from '../types';
import { authService } from './authService';

class AnalysisService {
  private baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

  async uploadAndAnalyze(file: File, type: AnalysisType): Promise<AnalysisResult> {
    try {
      const token = authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);

      const response = await fetch(`${this.baseUrl}/analysis/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Upload failed' }));
        throw new Error(errorData.message || errorData.error || 'Upload failed');
      }

      const data: ApiResponse<AnalysisResult> = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || data.message || 'Analysis failed');
      }

      return data.data;
    } catch (error) {
      console.error('Upload and analyze error:', error);
      throw error;
    }
  }

  async getAnalysisResults(
    type?: AnalysisType,
    page = 1,
    size = 10
  ): Promise<PaginatedResponse<AnalysisResult>> {
    try {
      const token = authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const params = new URLSearchParams({
        page: page.toString(),
        size: size.toString(),
        ...(type && { type }),
      });

      const response = await fetch(`${this.baseUrl}/analysis/results?${params}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to fetch results' }));
        throw new Error(errorData.message || errorData.error || 'Failed to fetch results');
      }

      const data: ApiResponse<PaginatedResponse<AnalysisResult>> = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || data.message || 'Failed to fetch results');
      }

      return data.data;
    } catch (error) {
      console.error('Get analysis results error:', error);
      throw error;
    }
  }

  async getAnalysisResult(id: string): Promise<AnalysisResult> {
    try {
      const token = authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await fetch(`${this.baseUrl}/analysis/results/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to fetch result' }));
        throw new Error(errorData.message || errorData.error || 'Failed to fetch result');
      }

      const data: ApiResponse<AnalysisResult> = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || data.message || 'Failed to fetch result');
      }

      return data.data;
    } catch (error) {
      console.error('Get analysis result error:', error);
      throw error;
    }
  }

  async deleteAnalysisResult(id: string): Promise<void> {
    try {
      const token = authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await fetch(`${this.baseUrl}/analysis/results/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to delete result' }));
        throw new Error(errorData.message || errorData.error || 'Failed to delete result');
      }

      const data: ApiResponse<any> = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || data.message || 'Failed to delete result');
      }
    } catch (error) {
      console.error('Delete analysis result error:', error);
      throw error;
    }
  }

  async retryAnalysis(id: string): Promise<AnalysisResult> {
    try {
      const token = authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await fetch(`${this.baseUrl}/analysis/results/${id}/retry`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to retry analysis' }));
        throw new Error(errorData.message || errorData.error || 'Failed to retry analysis');
      }

      const data: ApiResponse<AnalysisResult> = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || data.message || 'Failed to retry analysis');
      }

      return data.data;
    } catch (error) {
      console.error('Retry analysis error:', error);
      throw error;
    }
  }

  async getAnalysisTypes(): Promise<AnalysisType[]> {
    try {
      const token = authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await fetch(`${this.baseUrl}/analysis/types`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to fetch analysis types' }));
        throw new Error(errorData.message || errorData.error || 'Failed to fetch analysis types');
      }

      const data: ApiResponse<AnalysisType[]> = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || data.message || 'Failed to fetch analysis types');
      }

      return data.data;
    } catch (error) {
      console.error('Get analysis types error:', error);
      throw error;
    }
  }

  async getStatistics(): Promise<any> {
    try {
      const token = authService.getToken();
      if (!token) {
        throw new Error('Authentication required');
      }

      const response = await fetch(`${this.baseUrl}/analysis/statistics`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to fetch statistics' }));
        throw new Error(errorData.message || errorData.error || 'Failed to fetch statistics');
      }

      const data: ApiResponse<any> = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || data.message || 'Failed to fetch statistics');
      }

      return data.data;
    } catch (error) {
      console.error('Get statistics error:', error);
      throw error;
    }
  }
}

export const analysisService = new AnalysisService();
export default analysisService;