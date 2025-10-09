// API Client for Frontend-Backend Communication
import { API_CONFIG, API_ENDPOINTS, getAuthHeaders, ApiResponse } from '@/config/api';

// --- Login API Response Types ---
export interface LoginResponseData {
  user: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  };
  token: string;
}

class ApiError extends Error {
  code: string;
  status: number;
  details?: any;
  constructor(message: string, code: string, status: number, details?: any) {
    super(message);
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

class ApiClient {
  private baseURL: string;
  private timeout: number;

  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.REQUEST_TIMEOUT;
  }

  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    timeout: number = this.timeout
  ): Promise<ApiResponse<T>> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const token = this.getToken();
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        ...options,
        signal: controller.signal,
        headers: {
          ...getAuthHeaders(token ?? undefined),
          ...options.headers,
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new ApiError(
          errorData.message || 'Request failed',
          errorData.code || 'UNKNOWN_ERROR',
          response.status,
          errorData
        );
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        error instanceof Error ? error.message : 'Network error',
        'NETWORK_ERROR',
        0
      );
    }
  }

  // Authentication Methods
  async login<T>(email: string, password: string): Promise<ApiResponse<T>> {
    // Mock authentication for demo
    if (email === 'test@example.com' && password === 'password123') {
      const mockResponse: ApiResponse<any> = {
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: '1',
            name: 'Deepak Yadav',
            email: 'test@example.com',
            avatar: undefined,
            createdAt: new Date().toISOString()
          },
          token: 'mock-jwt-token-' + Date.now()
        }
      };
      
      // Store token in localStorage
      localStorage.setItem('token', mockResponse.data.token);
      
      return mockResponse as ApiResponse<T>;
    }
    
    // If not mock credentials, try real API
    try {
      const response = await this.request<T>(API_ENDPOINTS.AUTH.LOGIN, {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      
      // Store token in localStorage
      if (response.data && (response.data as any).token) {
        localStorage.setItem('token', (response.data as any).token);
      }
      
      return response;
    } catch (error) {
      // If API fails, return error
      return {
        success: false,
        message: 'Invalid credentials',
        data: null as any
      };
    }
  }

  async register(name: string, email: string, password: string): Promise<ApiResponse<LoginResponseData>> {
    // Mock registration for demo
    const mockResponse: ApiResponse<LoginResponseData> = {
      success: true,
      message: 'Account created successfully',
      data: {
        user: {
          id: Date.now().toString(),
          name: name,
          email: email,
          avatar: undefined
        },
        token: 'mock-jwt-token-' + Date.now()
      }
    };
    
    // Store token in localStorage
    localStorage.setItem('token', mockResponse.data.token);
    
    return mockResponse;
    
    // Original API call (commented out for demo)
    /*
    const response = await this.request<LoginResponseData>(API_ENDPOINTS.AUTH.REGISTER, {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    
    // Store token in localStorage
    if (response.data && response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    
    return response;
    */
  }

  async logout() {
    const response = await this.request(API_ENDPOINTS.AUTH.LOGOUT, {
      method: 'POST',
    });
    
    // Remove token from localStorage
    localStorage.removeItem('token');
    
    return response;
  }

  async getCurrentUser() {
    return this.request(API_ENDPOINTS.AUTH.ME);
  }

  // Ideas Methods
  async getIdeas(params?: { page?: number; limit?: number; category?: string; search?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.category) searchParams.append('category', params.category);
    if (params?.search) searchParams.append('search', params.search);

    const query = searchParams.toString();
    return this.request(`${API_ENDPOINTS.IDEAS.LIST}${query ? `?${query}` : ''}`);
  }

  async createIdea(ideaData: any) {
    return this.request(API_ENDPOINTS.IDEAS.CREATE, {
      method: 'POST',
      body: JSON.stringify(ideaData),
    });
  }

  async getIdeaById(id: string) {
    return this.request(API_ENDPOINTS.IDEAS.GET_BY_ID(id));
  }

  async updateIdea(id: string, updates: any) {
    return this.request(API_ENDPOINTS.IDEAS.UPDATE(id), {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteIdea(id: string) {
    return this.request(API_ENDPOINTS.IDEAS.DELETE(id), {
      method: 'DELETE',
    });
  }

  async likeIdea(id: string) {
    return this.request(API_ENDPOINTS.IDEAS.LIKE(id), {
      method: 'POST',
    });
  }

  // AI Methods
  async suggestCategories(title: string, description: string) {
    return this.request(API_ENDPOINTS.AI.SUGGEST_CATEGORIES, {
      method: 'POST',
      body: JSON.stringify({ title, description }),
    }, API_CONFIG.AI_REQUEST_TIMEOUT);
  }

  async suggestTags(description: string, category: string) {
    return this.request(API_ENDPOINTS.AI.SUGGEST_TAGS, {
      method: 'POST',
      body: JSON.stringify({ description, category }),
    }, API_CONFIG.AI_REQUEST_TIMEOUT);
  }

  async generateQuestionnaire(ideaId: string) {
    return this.request(API_ENDPOINTS.AI.GENERATE_QUESTIONNAIRE(ideaId), {
      method: 'POST',
    }, API_CONFIG.AI_REQUEST_TIMEOUT);
  }

  async analyzeResponses(questionnaireId: string) {
    return this.request(API_ENDPOINTS.AI.ANALYZE_RESPONSES(questionnaireId), {
      method: 'POST',
    }, API_CONFIG.AI_REQUEST_TIMEOUT);
  }

  // User Methods
  async getUserProfile() {
    return this.request(API_ENDPOINTS.USERS.PROFILE);
  }

  async updateUserProfile(updates: { name?: string; avatar?: string }) {
    return this.request(API_ENDPOINTS.USERS.UPDATE_PROFILE, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async getUserAnalytics() {
    return this.request(API_ENDPOINTS.USERS.ANALYTICS);
  }

  // Support Methods
  async submitContactForm(data: any) {
    return this.request(API_ENDPOINTS.SUPPORT.CONTACT, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

export const apiClient = new ApiClient();
export default apiClient;