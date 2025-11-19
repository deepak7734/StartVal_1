import { NextResponse } from 'next/server';
import { aiService, AIServiceError } from '@/lib/ai-service';

export async function GET() {
  try {
    console.log('Testing OpenAI API connection via AI Service...');
    
    // Use the centralized AI service with OpenAI provider
    const response = await aiService.generate("Say 'Hello, World!'", {
      provider: 'openai',
      model: 'gpt-3.5-turbo',
      temperature: 0.7,
    });
    
    return NextResponse.json({
      success: true,
      response: response.content,
      model: response.model,
      provider: response.provider,
      usage: response.usage,
      availableProviders: aiService.getAvailableProviders(),
    });
    
  } catch (error: any) {
    console.error('OpenAI API Error:', error);
    
    const statusCode = error instanceof AIServiceError ? error.statusCode : 500;
    
    return NextResponse.json({
      success: false,
      error: error.message,
      provider: error instanceof AIServiceError ? error.provider : undefined,
      details: error instanceof AIServiceError ? error.details : undefined,
      availableProviders: aiService.getAvailableProviders(),
    }, { status: statusCode });
  }
}
