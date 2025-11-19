// Centralized AI Service for Multiple Providers
// Supports OpenAI, Google Gemini, and OpenRouter

import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';

// AI Provider Types
export type AIProvider = 'openai' | 'gemini' | 'openrouter';

// AI Service Configuration
export interface AIServiceConfig {
  provider: AIProvider;
  model?: string;
  temperature?: number;
  maxTokens?: number;
  timeout?: number;
}

// AI Response Interface
export interface AIResponse {
  content: string;
  model: string;
  usage?: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  };
  provider: AIProvider;
}

// AI Service Error
export class AIServiceError extends Error {
  constructor(
    message: string,
    public provider: AIProvider,
    public statusCode?: number,
    public details?: any
  ) {
    super(message);
    this.name = 'AIServiceError';
  }
}

// Rate Limiter
class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  private windowMs: number;
  private maxRequests: number;

  constructor(windowMs: number, maxRequests: number) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
  }

  canMakeRequest(key: string): boolean {
    const now = Date.now();
    const requests = this.requests.get(key) || [];
    
    // Remove old requests outside the window
    const recentRequests = requests.filter(time => now - time < this.windowMs);
    
    if (recentRequests.length >= this.maxRequests) {
      return false;
    }
    
    recentRequests.push(now);
    this.requests.set(key, recentRequests);
    return true;
  }

  getWaitTime(key: string): number {
    const now = Date.now();
    const requests = this.requests.get(key) || [];
    const recentRequests = requests.filter(time => now - time < this.windowMs);
    
    if (recentRequests.length === 0) return 0;
    
    const oldestRequest = Math.min(...recentRequests);
    return this.windowMs - (now - oldestRequest);
  }
}

// Retry utility
async function retry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      if (attempt < maxRetries) {
        // Exponential backoff
        const waitTime = delay * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, waitTime));
      }
    }
  }
  
  throw lastError!;
}

// AI Service Class
export class AIService {
  private openaiClient?: OpenAI;
  private geminiClient?: GoogleGenerativeAI;
  private rateLimiter: RateLimiter;
  private defaultConfig: AIServiceConfig;

  constructor() {
    // Initialize rate limiter: 60 requests per minute per provider
    this.rateLimiter = new RateLimiter(60 * 1000, 60);
    
    // Default configuration
    this.defaultConfig = {
      provider: this.getDefaultProvider(),
      model: this.getDefaultModel(),
      temperature: 0.7,
      maxTokens: 2000,
      timeout: 60000, // 60 seconds
    };

    // Initialize clients if API keys are available
    this.initializeClients();
  }

  private getDefaultProvider(): AIProvider {
    // Priority: Gemini > OpenAI > OpenRouter
    if (process.env.GOOGLE_AI_API_KEY || process.env.GEMINI_API_KEY) {
      return 'gemini';
    }
    if (process.env.OPENAI_API_KEY) {
      return 'openai';
    }
    if (process.env.OPENROUTER_API_KEY) {
      return 'openrouter';
    }
    return 'openrouter'; // Fallback
  }

  private getDefaultModel(): string {
    const provider = this.getDefaultProvider();
    switch (provider) {
      case 'gemini':
        return 'gemini-pro';
      case 'openai':
        return 'gpt-3.5-turbo';
      case 'openrouter':
        return 'google/gemini-2.5-flash'; // Valid OpenRouter model
      default:
        return 'google/gemini-2.5-flash'; // Valid OpenRouter model
    }
  }

  private initializeClients() {
    // Initialize OpenAI client
    if (process.env.OPENAI_API_KEY) {
      this.openaiClient = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    }

    // Initialize Gemini client
    const geminiKey = process.env.GOOGLE_AI_API_KEY || process.env.GEMINI_API_KEY;
    if (geminiKey) {
      this.geminiClient = new GoogleGenerativeAI(geminiKey);
    }
  }

  private async callOpenAI(
    prompt: string,
    config: AIServiceConfig
  ): Promise<AIResponse> {
    if (!this.openaiClient) {
      throw new AIServiceError(
        'OpenAI API key not configured',
        'openai',
        500
      );
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), config.timeout || 60000);

    try {
      const completion = await this.openaiClient.chat.completions.create(
        {
          model: config.model || 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: 'You are a helpful assistant.' },
            { role: 'user', content: prompt },
          ],
          temperature: config.temperature || 0.7,
          max_tokens: config.maxTokens || 2000,
        },
        { signal: controller.signal }
      );

      clearTimeout(timeoutId);

      return {
        content: completion.choices[0]?.message?.content || '',
        model: completion.model,
        usage: {
          promptTokens: completion.usage?.prompt_tokens,
          completionTokens: completion.usage?.completion_tokens,
          totalTokens: completion.usage?.total_tokens,
        },
        provider: 'openai',
      };
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new AIServiceError('Request timeout', 'openai', 408);
      }
      throw new AIServiceError(
        error.message || 'OpenAI API error',
        'openai',
        error.status || 500,
        error
      );
    }
  }

  private async callGemini(
    prompt: string,
    config: AIServiceConfig
  ): Promise<AIResponse> {
    const geminiKey = process.env.GOOGLE_AI_API_KEY || process.env.GEMINI_API_KEY;
    if (!geminiKey || !this.geminiClient) {
      throw new AIServiceError(
        'Gemini API key not configured',
        'gemini',
        500
      );
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), config.timeout || 60000);

    try {
      const model = this.geminiClient.getGenerativeModel({
        model: config.model || 'gemini-pro',
      });

      const result = await Promise.race([
        model.generateContent(prompt),
        new Promise((_, reject) => {
          timeoutId;
          controller.signal.addEventListener('abort', () => {
            clearTimeout(timeoutId);
            reject(new Error('Request timeout'));
          });
        }),
      ]) as any;

      clearTimeout(timeoutId);

      const response = await result.response;
      const text = response.text();

      return {
        content: text,
        model: config.model || 'gemini-pro',
        provider: 'gemini',
      };
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error.message === 'Request timeout' || error.name === 'AbortError') {
        throw new AIServiceError('Request timeout', 'gemini', 408);
      }
      throw new AIServiceError(
        error.message || 'Gemini API error',
        'gemini',
        error.status || 500,
        error
      );
    }
  }

  private async callOpenRouter(
    prompt: string,
    config: AIServiceConfig
  ): Promise<AIResponse> {
    const apiKey = process.env.OPENROUTER_API_KEY;
    console.log('🔑 OpenRouter API Key check:', apiKey ? `Key exists (${apiKey.substring(0, 10)}...)` : '❌ NO KEY FOUND');
    
    if (!apiKey) {
      console.error('❌ OpenRouter API key not configured in environment variables');
      throw new AIServiceError(
        'OpenRouter API key not configured',
        'openrouter',
        500
      );
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), config.timeout || 60000);

    try {
      const model = config.model || 'google/gemini-2.5-flash';
      console.log('🚀 Calling OpenRouter API with model:', model);
      console.log('📝 Prompt length:', prompt.length, 'characters');
      
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
          'X-Title': 'StartVal',
        },
        body: JSON.stringify({
          model: model,
          messages: [
            { role: 'user', content: prompt },
          ],
          temperature: config.temperature || 0.7,
          max_tokens: config.maxTokens || 2000,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      
      console.log('📡 OpenRouter response status:', response.status, response.statusText);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('❌ OpenRouter API error response:', errorData);
        throw new AIServiceError(
          errorData.error?.message || `HTTP ${response.status}`,
          'openrouter',
          response.status,
          errorData
        );
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || '';
      
      console.log('✅ OpenRouter API success!');
      console.log('📊 Response length:', content.length, 'characters');
      console.log('📊 First 200 chars:', content.substring(0, 200));
      console.log('📊 Usage:', data.usage);

      return {
        content,
        model: data.model || config.model || 'google/gemini-2.5-flash',
        usage: {
          promptTokens: data.usage?.prompt_tokens,
          completionTokens: data.usage?.completion_tokens,
          totalTokens: data.usage?.total_tokens,
        },
        provider: 'openrouter',
      };
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new AIServiceError('Request timeout', 'openrouter', 408);
      }
      if (error instanceof AIServiceError) {
        throw error;
      }
      throw new AIServiceError(
        error.message || 'OpenRouter API error',
        'openrouter',
        error.status || 500,
        error
      );
    }
  }

  /**
   * Generate text using AI
   */
  async generate(
    prompt: string,
    config?: Partial<AIServiceConfig>
  ): Promise<AIResponse> {
    const finalConfig: AIServiceConfig = {
      ...this.defaultConfig,
      ...config,
    };

    // Check rate limiting
    if (!this.rateLimiter.canMakeRequest(finalConfig.provider)) {
      const waitTime = this.rateLimiter.getWaitTime(finalConfig.provider);
      throw new AIServiceError(
        `Rate limit exceeded. Please wait ${Math.ceil(waitTime / 1000)} seconds.`,
        finalConfig.provider,
        429
      );
    }

    // Retry logic with exponential backoff
    return retry(async () => {
      switch (finalConfig.provider) {
        case 'openai':
          return this.callOpenAI(prompt, finalConfig);
        case 'gemini':
          return this.callGemini(prompt, finalConfig);
        case 'openrouter':
          return this.callOpenRouter(prompt, finalConfig);
        default:
          throw new AIServiceError(
            `Unknown provider: ${finalConfig.provider}`,
            finalConfig.provider,
            400
          );
      }
    }, 3, 1000);
  }

  /**
   * Generate JSON response (parsed)
   */
  async generateJSON<T = any>(
    prompt: string,
    config?: Partial<AIServiceConfig>
  ): Promise<T> {
    const jsonPrompt = `${prompt}\n\nCRITICAL: You must respond with ONLY a valid JSON array. No text before or after. No markdown code blocks. No explanations. Just the raw JSON array starting with [ and ending with ]. Example: ["Question 1?", "Question 2?", "Question 3?"]`;
    const response = await this.generate(jsonPrompt, config);
    
    try {
      let cleaned = response.content.trim();
      
      // Remove markdown code blocks if present
      cleaned = cleaned.replace(/```json\n?/gi, '').replace(/```\n?/g, '').trim();
      
      // Try to find JSON array in the content
      const jsonMatch = cleaned.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        cleaned = jsonMatch[0];
      }
      
      // Remove any leading/trailing text
      const startIndex = cleaned.indexOf('[');
      const endIndex = cleaned.lastIndexOf(']');
      if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
        cleaned = cleaned.substring(startIndex, endIndex + 1);
      }
      
      return JSON.parse(cleaned) as T;
    } catch (error) {
      console.error('JSON parsing error. Content:', response.content.substring(0, 200));
      throw new AIServiceError(
        'Failed to parse JSON response from AI',
        response.provider,
        500,
        { originalContent: response.content, error }
      );
    }
  }

  /**
   * Check if a provider is available
   */
  isProviderAvailable(provider: AIProvider): boolean {
    switch (provider) {
      case 'openai':
        return !!process.env.OPENAI_API_KEY;
      case 'gemini':
        return !!(process.env.GOOGLE_AI_API_KEY || process.env.GEMINI_API_KEY);
      case 'openrouter':
        return !!process.env.OPENROUTER_API_KEY;
      default:
        return false;
    }
  }

  /**
   * Get available providers
   */
  getAvailableProviders(): AIProvider[] {
    const providers: AIProvider[] = [];
    if (this.isProviderAvailable('openai')) providers.push('openai');
    if (this.isProviderAvailable('gemini')) providers.push('gemini');
    if (this.isProviderAvailable('openrouter')) providers.push('openrouter');
    return providers;
  }
}

// Export singleton instance
export const aiService = new AIService();
export default aiService;

