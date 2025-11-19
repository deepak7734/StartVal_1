import { NextResponse } from 'next/server';
import { aiService, AIServiceError } from '@/lib/ai-service';

export async function GET() {
  try {
    // Test connection using the centralized AI service
    const response = await aiService.generate('Say "Hello, World!"', {
      temperature: 0.7,
      maxTokens: 100,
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
    const statusCode = error instanceof AIServiceError ? error.statusCode : 500;
    
    return NextResponse.json({
      success: false,
      error: error.message,
      provider: error instanceof AIServiceError ? error.provider : undefined,
      availableProviders: aiService.getAvailableProviders(),
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    }, { status: statusCode });
  }
}
