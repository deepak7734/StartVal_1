import { NextResponse } from 'next/server';
import { aiService, AIServiceError } from '@/lib/ai-service';

export async function GET() {
  try {
    console.log('🚀 Testing Gemini via AI Service...');
    
    const prompt = 'Generate 2 simple survey questions about fitness apps.';
    
    // Use the centralized AI service with Gemini provider
    const response = await aiService.generate(prompt, {
      provider: 'gemini',
      temperature: 0.7,
      maxTokens: 1000,
    });
    
    console.log('✅ Received response from AI Service:', response.content);
    
    return NextResponse.json({
      success: true,
      response: response.content,
      provider: response.provider,
      model: response.model,
      usage: response.usage,
      availableProviders: aiService.getAvailableProviders(),
    });
    
  } catch (error: any) {
    console.error('❌ Error in test endpoint:', error);
    
    const statusCode = error instanceof AIServiceError ? error.statusCode : 500;
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message,
        provider: error instanceof AIServiceError ? error.provider : undefined,
        details: error instanceof AIServiceError ? error.details : undefined,
        availableProviders: aiService.getAvailableProviders(),
      },
      { status: statusCode }
    );
  }
}
