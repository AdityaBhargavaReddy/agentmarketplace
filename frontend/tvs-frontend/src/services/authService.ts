import api from './api';
import { User } from '../types';

export const authService = {
  async login(email: string, password: string) {
    const response = await api.post('http://localhost:8000/api/auth/login', { email, password });
    return response.data;
  },

  async verifyOTP(email: string, otpCode: string) {
    const response = await api.post('http://localhost:8000/api/auth/verify-otp', { email, otp_code: otpCode });
    // Store token and user info
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  async logout() {
    try {
      await api.post('http://localhost:8000/api/auth/logout');
    } finally {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
    }
  },

  async setPassword(token: string, password: string) {
    const response = await api.post('http://localhost:8000/api/auth/set-password', { token, password });
    return response.data;
  },

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('access_token');
  },
};
