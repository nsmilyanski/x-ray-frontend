import { User, LoginCredentials, SignupData, ApiResponse } from '../types';

const STORAGE_KEY = 'auth_token';
const USER_KEY = 'auth_user';

class AuthService {
  private baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

  async login(credentials: LoginCredentials): Promise<User> {
    const response = await fetch(`${this.baseUrl}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Login failed' }));
      throw new Error(errorData.message || errorData.error || 'Login failed');
    }

    const data: ApiResponse<{ user: User; token: string }> = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || data.message || 'Login failed');
    }
    
    localStorage.setItem(STORAGE_KEY, data.data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.data.user));

    return data.data.user;
  }

  async signup(signupData: SignupData): Promise<User> {
    // Validate passwords match
    if (signupData.password !== signupData.confirmPassword) {
      throw new Error('Passwords do not match');
    }

    const response = await fetch(`${this.baseUrl}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: signupData.name,
        email: signupData.email,
        password: signupData.password,
        role: signupData.role,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Signup failed' }));
      throw new Error(errorData.message || errorData.error || 'Signup failed');
    }

    const data: ApiResponse<{ user: User; token: string }> = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || data.message || 'Signup failed');
    }
    
    localStorage.setItem(STORAGE_KEY, data.data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.data.user));

    return data.data.user;
  }

  async getCurrentUser(): Promise<User | null> {
    const token = localStorage.getItem(STORAGE_KEY);

    if (!token) {
      return null;
    }

    try {
      const response = await fetch(`${this.baseUrl}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        // If token is invalid, clear it and return null
        this.logout();
        return null;
      }

      const data: ApiResponse<User> = await response.json();
      
      if (!data.success) {
        this.logout();
        return null;
      }
      
      // Update stored user data
      localStorage.setItem(USER_KEY, JSON.stringify(data.data));
      return data.data;
    } catch (error) {
      console.error('Get current user error:', error);
      this.logout();
      return null;
    }
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(USER_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(STORAGE_KEY);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return token !== null;
  }
}

export const authService = new AuthService();
export default authService;