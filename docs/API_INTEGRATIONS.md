# API Integrations Documentation

This document describes the API integration system for StartVal, including AI services, external APIs, and best practices.

## Overview

StartVal uses a centralized API integration system that provides:
- **Unified interface** for multiple AI providers (OpenAI, Gemini, OpenRouter)
- **Automatic retry logic** with exponential backoff
- **Rate limiting** to prevent API abuse
- **Error handling** with detailed error information
- **Security** - no hardcoded API keys

## AI Service Integration

### Centralized AI Service

The AI service (`lib/ai-service.ts`) provides a unified interface for multiple AI providers:

```typescript
import { aiService, AIServiceError } from '@/lib/ai-service';

// Generate text
const response = await aiService.generate('Your prompt here', {
  provider: 'gemini', // or 'openai' or 'openrouter'
  temperature: 0.7,
  maxTokens: 2000,
});

// Generate JSON response
const data = await aiService.generateJSON<YourType>('Your prompt here');

// Check available providers
const providers = aiService.getAvailableProviders();
```

### Supported Providers

#### 1. Google Gemini (Recommended)
- **Free tier**: 60 requests/minute, 1,500/day, 1M/month
- **Get API key**: https://makersuite.google.com/app/apikey
- **Environment variable**: `GOOGLE_AI_API_KEY` or `GEMINI_API_KEY`
- **Default model**: `gemini-pro`

#### 2. OpenAI
- **Pricing**: Pay-per-use
- **Get API key**: https://platform.openai.com/api-keys
- **Environment variable**: `OPENAI_API_KEY`
- **Default model**: `gpt-3.5-turbo`

#### 3. OpenRouter
- **Pricing**: Varies by model
- **Get API key**: https://openrouter.ai/keys
- **Environment variable**: `OPENROUTER_API_KEY`
- **Default model**: `google/gemini-2.5-flash`

### Configuration

The AI service automatically selects the best available provider based on configured API keys:
1. Gemini (if `GOOGLE_AI_API_KEY` or `GEMINI_API_KEY` is set)
2. OpenAI (if `OPENAI_API_KEY` is set)
3. OpenRouter (if `OPENROUTER_API_KEY` is set)

### Features

#### Rate Limiting
- **Limit**: 60 requests per minute per provider
- **Automatic**: Enforced automatically
- **Error**: Returns 429 status code with wait time

#### Retry Logic
- **Max retries**: 3 attempts
- **Backoff**: Exponential (1s, 2s, 4s)
- **Automatic**: Handles transient failures

#### Error Handling
```typescript
try {
  const response = await aiService.generate('prompt');
} catch (error) {
  if (error instanceof AIServiceError) {
    console.error('Provider:', error.provider);
    console.error('Status:', error.statusCode);
    console.error('Details:', error.details);
  }
}
```

## API Routes

### Question Generation

**Endpoint**: `POST /api/generate-questions`

**Request Body**:
```json
{
  "ideaOverview": "AI-powered fitness app",
  "problem": "People struggle with proper form",
  "solution": "AI provides real-time feedback",
  "targetUser": "Fitness enthusiasts",
  "problemImportance": "High",
  "uniqueness": "Advanced computer vision",
  "stage": "MVP",
  "validationGoal": ["Problem validation", "Solution fit"]
}
```

**Response**:
```json
{
  "success": true,
  "questions": [
    "How often do you face this problem?",
    "What existing solutions have you tried?"
  ],
  "message": "Successfully generated questions using AI"
}
```

### Test Endpoints

- `GET /api/test-connection` - Test AI service connection
- `GET /api/test-gemini` - Test Gemini provider
- `GET /api/test-openai` - Test OpenAI provider

## Environment Variables

Create a `.env.local` file in the project root:

```env
# AI Service Keys (at least one required)
GOOGLE_AI_API_KEY=your_key_here
# OR
GEMINI_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
OPENROUTER_API_KEY=your_key_here

# Application
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Other services
DATABASE_URL=your_database_url
SENDGRID_API_KEY=your_sendgrid_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
```

## Usage Examples

### Basic Text Generation

```typescript
import { aiService } from '@/lib/ai-service';

const response = await aiService.generate(
  'Generate 5 survey questions about fitness apps',
  {
    provider: 'gemini',
    temperature: 0.7,
  }
);

console.log(response.content);
console.log(response.provider);
console.log(response.usage);
```

### JSON Generation

```typescript
interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'open-ended';
}

const questions = await aiService.generateJSON<Question[]>(
  'Generate 5 survey questions as JSON array'
);
```

### Provider Selection

```typescript
// Use specific provider
const response = await aiService.generate('prompt', {
  provider: 'openai',
});

// Use default (auto-selected)
const response = await aiService.generate('prompt');

// Check availability
if (aiService.isProviderAvailable('gemini')) {
  // Use Gemini
}
```

## Error Handling

### Common Errors

1. **429 Rate Limit Exceeded**
   - **Cause**: Too many requests
   - **Solution**: Wait or implement request queuing

2. **500 API Key Not Configured**
   - **Cause**: Missing environment variable
   - **Solution**: Add API key to `.env.local`

3. **408 Request Timeout**
   - **Cause**: Request took too long
   - **Solution**: Increase timeout or simplify prompt

4. **Network Error**
   - **Cause**: Connection issues
   - **Solution**: Retry logic handles this automatically

### Error Response Format

```typescript
{
  success: false,
  error: "Error message",
  provider: "gemini",
  statusCode: 429,
  details: { /* additional info */ }
}
```

## Best Practices

1. **Always use the centralized service** - Don't call AI APIs directly
2. **Handle errors gracefully** - Use fallback content when possible
3. **Respect rate limits** - Implement request queuing for high-volume operations
4. **Use appropriate models** - Balance cost and quality
5. **Monitor usage** - Track token usage and costs
6. **Secure API keys** - Never commit keys to version control

## Security

- ✅ All API keys stored in environment variables
- ✅ No hardcoded keys in source code
- ✅ Rate limiting prevents abuse
- ✅ Request timeouts prevent hanging requests
- ✅ Error messages don't expose sensitive information

## Troubleshooting

### AI Service Not Working

1. Check environment variables are set
2. Verify API keys are valid
3. Check network connectivity
4. Review error logs for details

### Rate Limit Errors

1. Implement request queuing
2. Use multiple providers (load balancing)
3. Cache responses when possible
4. Reduce request frequency

### Timeout Errors

1. Simplify prompts
2. Reduce maxTokens
3. Increase timeout value
4. Check network latency

## Migration Guide

### From Direct API Calls

**Before**:
```typescript
const response = await fetch('https://api.openai.com/...', {
  headers: { 'Authorization': `Bearer ${API_KEY}` },
  // ...
});
```

**After**:
```typescript
import { aiService } from '@/lib/ai-service';
const response = await aiService.generate('prompt', {
  provider: 'openai',
});
```

## Additional Resources

- [Google Gemini Documentation](https://ai.google.dev/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [OpenRouter Documentation](https://openrouter.ai/docs)
- [API Endpoints Documentation](./API_ENDPOINTS_DETAILED.md)

