// API Configuration for Backend Integration
// This file contains all API endpoints and configuration

export const API_CONFIG = {
  // Base URL - Update this with your backend URL
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  
  // API Keys and Authentication
  API_KEY: process.env.NEXT_PUBLIC_API_KEY || '',
  JWT_SECRET: process.env.JWT_SECRET || '',
  
  // External API Keys (for AI services - use lib/ai-service.ts instead)
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY || '',
  GOOGLE_AI_API_KEY: process.env.GOOGLE_AI_API_KEY || '',
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || '', // Alias for GOOGLE_AI_API_KEY
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY || '',
  
  // Database Configuration
  DATABASE_URL: process.env.DATABASE_URL || '',
  
  // Email Service
  SENDGRID_API_KEY: process.env.SENDGRID_API_KEY || '',
  SMTP_HOST: process.env.SMTP_HOST || '',
  SMTP_PORT: process.env.SMTP_PORT || '',
  SMTP_USER: process.env.SMTP_USER || '',
  SMTP_PASS: process.env.SMTP_PASS || '',
  
  // File Upload
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
  
  // Analytics
  GOOGLE_ANALYTICS_ID: process.env.GOOGLE_ANALYTICS_ID || '',
  
  // Rate Limiting
  RATE_LIMIT_WINDOW: 15 * 60 * 1000, // 15 minutes
  RATE_LIMIT_MAX_REQUESTS: 100,
  
  // Timeouts
  REQUEST_TIMEOUT: 30000, // 30 seconds
  AI_REQUEST_TIMEOUT: 60000, // 60 seconds for AI operations
};

// API Endpoints - Updated to match our backend
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  
  // User Management
  USERS: {
    PROFILE: '/user/me',
    UPDATE_PROFILE: '/user/me',
    ANALYTICS: '/user/analytics',
  },
  
  // Ideas Management
  IDEAS: {
    LIST: '/ideas',
    CREATE: '/ideas',
    GET_BY_ID: (id: string) => `/ideas/${id}`,
    UPDATE: (id: string) => `/ideas/${id}`,
    DELETE: (id: string) => `/ideas/${id}`,
    LIKE: (id: string) => `/ideas/${id}/like`,
  },
  
  // AI Services
  AI: {
    SUGGEST_CATEGORIES: '/ai/suggest-categories',
    SUGGEST_TAGS: '/ai/suggest-tags',
    GENERATE_QUESTIONNAIRE: (ideaId: string) => `/ai/generate-questionnaire/${ideaId}`,
    ANALYZE_RESPONSES: (questionnaireId: string) => `/ai/analyze-responses/${questionnaireId}`,
  },
  
  // Analytics
  ANALYTICS: {
    USER_STATS: '/user/analytics',
  },
  
  // Support
  SUPPORT: {
    CONTACT: '/support/contact',
    FAQ: '/support/faq',
    TICKETS: '/support/tickets',
    CREATE_TICKET: '/support/tickets',
  },
};

// Request Headers
export const getAuthHeaders = (token?: string) => ({
  'Content-Type': 'application/json',
  'Authorization': token ? `Bearer ${token}` : '',
  'X-API-Key': API_CONFIG.API_KEY,
});

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Error Types
export interface ApiError {
  message: string;
  code: string;
  status: number;
  details?: any;
}