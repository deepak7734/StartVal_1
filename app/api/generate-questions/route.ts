import { NextRequest, NextResponse } from 'next/server';
import { aiService, AIServiceError } from '@/lib/ai-service';

// Force dynamic rendering - required for API routes that use request.json()
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// Fallback questions in case of API failure
const FALLBACK_QUESTIONS = [
  "How often do you currently face the problem that this solution addresses?",
  "What is your biggest pain point when dealing with this issue?",
  "How much time or money do you currently spend solving this problem?",
  "What existing solutions have you tried, and why didn't they work for you?",
  "On a scale of 1-10, how likely are you to recommend this solution to others?"
];

// Function to extract questions from text if JSON parsing fails
function extractQuestionsFromText(text: string): string[] {
  // Try to find JSON array in the text
  const jsonMatch = text.match(/\[[\s\S]*?\]/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.filter(q => typeof q === 'string' && q.trim().length > 0);
      }
    } catch (e) {
      console.warn('Failed to parse JSON array from text:', e);
    }
  }
  
  // Try to extract numbered questions
  const questionRegex = /(?:^|\n)\s*(?:\d+[\.\)]\s*)?([^\n?]+\?)/g;
  const matches = [...text.matchAll(questionRegex)];
  if (matches.length > 0) {
    return matches.map(m => m[1].trim()).filter(q => q.length > 0).slice(0, 10);
  }
  
  // Try to extract lines that look like questions
  const lines = text.split('\n').filter(line => {
    const trimmed = line.trim();
    return trimmed.length > 10 && (trimmed.includes('?') || trimmed.match(/^(how|what|when|where|why|who|which|do|are|is|can|would|will)/i));
  });
  
  if (lines.length > 0) {
    return lines.slice(0, 10).map(l => l.trim().replace(/^[-*•]\s*/, '').replace(/^\d+[\.\)]\s*/, ''));
  }
  
  return [];
}

// Function to generate questions using AI service
async function generateQuestionsWithAI(formData: any): Promise<string[]> {
  try {
    const {
      ideaOverview = '',
      problem = '',
      solution = '',
      targetUser = 'users',
      problemImportance = '',
      uniqueness = '',
      stage = '',
      validationGoal = []
    } = formData;

    console.log('Generating questions using AI service...');
    console.log('Form data:', { ideaOverview, problem, solution, targetUser });
    
    const prompt = `You are a startup validation expert. Generate exactly 10 survey questions to validate this startup idea:

Idea Overview: ${ideaOverview}
Problem: ${problem}
Problem Importance: ${problemImportance}
Target Users: ${targetUser}
Solution: ${solution}
Unique Value Proposition: ${uniqueness}
Development Stage: ${stage}
Validation Goals: ${validationGoal.join(', ')}

Generate a mix of open-ended and multiple-choice questions that will help validate this business idea. Focus on understanding:
1. Problem validation
2. Solution fit
3. Willingness to pay
4. User behavior and preferences
5. Market size and competition

CRITICAL INSTRUCTIONS:
- Respond with ONLY a valid JSON array
- No markdown code blocks
- No explanations or text before/after
- Just the raw JSON array
- Each question must be a string ending with "?"
- Example: ["How often do you face this problem?", "What solutions have you tried?", "Would you pay for this solution?"]`;

    // First try to get JSON response
    try {
      console.log('Attempting to generate JSON questions...');
      const questions = await aiService.generateJSON<string[]>(prompt, {
        temperature: 0.7,
        maxTokens: 2000,
      });
      
      console.log('Raw questions from AI:', questions);
      
      if (Array.isArray(questions) && questions.length > 0) {
        const filtered = questions.slice(0, 10).filter(q => typeof q === 'string' && q.trim().length > 0);
        console.log('Successfully parsed JSON questions:', filtered.length);
        console.log('First 3 questions:', filtered.slice(0, 3));
        return filtered;
      } else {
        console.warn('Questions array is empty or invalid:', questions);
      }
    } catch (jsonError: any) {
      console.error('❌ JSON parsing failed:', jsonError.message);
      console.error('Error details:', {
        name: jsonError.name,
        provider: jsonError.provider,
        statusCode: jsonError.statusCode,
        details: jsonError.details
      });
      
      // If JSON parsing fails, try to get the raw response and extract questions
      try {
        console.log('Attempting to extract questions from raw text...');
        const rawResponse = await aiService.generate(prompt, {
          temperature: 0.7,
          maxTokens: 2000,
        });
        
        console.log('Raw AI response (first 1000 chars):', rawResponse.content.substring(0, 1000));
        console.log('Full response length:', rawResponse.content.length);
        
        const extractedQuestions = extractQuestionsFromText(rawResponse.content);
        console.log('Extracted questions:', extractedQuestions);
        
        if (extractedQuestions.length > 0) {
          console.log('✅ Successfully extracted questions from text:', extractedQuestions.length);
          return extractedQuestions.slice(0, 10);
        } else {
          console.warn('⚠️ No questions could be extracted from text');
        }
      } catch (extractError: any) {
        console.error('❌ Failed to extract questions from text:', extractError.message);
        console.error('Extract error details:', {
          name: extractError.name,
          provider: extractError.provider,
          statusCode: extractError.statusCode,
          details: extractError.details
        });
        throw extractError; // Re-throw to be caught by outer catch
      }
    }
    
    console.warn('No questions could be generated, using fallback');
    return FALLBACK_QUESTIONS;
    
  } catch (error: any) {
    console.error('❌❌❌ ERROR in generateQuestionsWithAI ❌❌❌');
    console.error('Error type:', error?.constructor?.name || typeof error);
    console.error('Error message:', error?.message);
    console.error('Error stack:', error?.stack);
    
    // Log detailed error information
    if (error instanceof AIServiceError) {
      console.error('AI Service Error Details:', {
        message: error.message,
        provider: error.provider,
        statusCode: error.statusCode,
        details: error.details,
      });
      
      if (error.statusCode === 429) {
        console.warn('Rate limit exceeded, using fallback questions');
      } else if (error.statusCode === 500) {
        console.error('AI Service internal error - check API key and configuration');
      }
    } else {
      console.error('Unknown error type:', error);
      console.error('Full error object:', JSON.stringify(error, Object.getOwnPropertyNames(error)));
    }
    
    return FALLBACK_QUESTIONS;
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log('📥 POST /api/generate-questions - Request received');
    
    // Parse request body with error handling
    let body;
    try {
      body = await request.json();
      console.log('✅ Request body parsed successfully. Keys:', Object.keys(body));
    } catch (parseError: any) {
      console.error('❌ Failed to parse request body:', parseError.message);
      return NextResponse.json({
        success: false,
        error: 'Invalid JSON in request body',
        questions: FALLBACK_QUESTIONS,
        message: 'Using fallback questions due to invalid request',
        isFallback: true
      }, { status: 400 });
    }
    
    // Validate required fields
    const requiredFields = ['ideaOverview', 'problem', 'solution'];
    const missingFields = requiredFields.filter(field => !body[field]);
    
    if (missingFields.length > 0) {
      console.warn('⚠️ Missing required fields:', missingFields);
      // Still return 200 with fallback questions so frontend can display them
      return NextResponse.json({
        success: false,
        error: `Missing required fields: ${missingFields.join(', ')}`,
        questions: FALLBACK_QUESTIONS,
        message: 'Using fallback questions due to missing fields',
        isFallback: true
      });
    }
    
    console.log('🚀 Starting AI question generation...');
    
    // Generate questions using AI service
    const questions = await generateQuestionsWithAI(body);
    
    console.log('✅ Questions generated. Count:', questions.length);
    
    // Check if we got fallback questions
    const isFallback = questions.length === FALLBACK_QUESTIONS.length && 
                       questions.every((q, i) => q === FALLBACK_QUESTIONS[i]);
    
    console.log('📊 Is fallback:', isFallback);
    
    // Return success response with generated questions
    return NextResponse.json({
      success: !isFallback,
      questions,
      message: isFallback 
        ? 'Using fallback questions due to AI generation failure'
        : 'Successfully generated questions using AI',
      isFallback
    });
    
  } catch (error: any) {
    console.error('❌❌❌ CRITICAL ERROR in POST /api/generate-questions ❌❌❌');
    console.error('Error type:', error?.constructor?.name || typeof error);
    console.error('Error message:', error?.message);
    console.error('Error stack:', error?.stack);
    
    // ALWAYS return JSON, never let Next.js return HTML error page
    try {
      return NextResponse.json({
        success: false,
        questions: FALLBACK_QUESTIONS,
        error: `Error generating questions with AI: ${error?.message || 'Unknown error'}. Using fallback questions.`,
        message: 'Using fallback questions due to error',
        isFallback: true
      }, { status: 200 }); // Return 200 so frontend doesn't treat it as error
    } catch (jsonError) {
      // Last resort - if even JSON.stringify fails, return minimal response
      console.error('❌ Failed to create JSON response:', jsonError);
      return new NextResponse(JSON.stringify({
        success: false,
        questions: FALLBACK_QUESTIONS,
        error: 'Server error',
        isFallback: true
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }
}

// Simple test endpoint to verify the API is working
export async function GET() {
  // Test question generation with sample data
  try {
    const testData = {
      ideaOverview: 'AI-powered fitness app',
      problem: 'People struggle with proper form during workouts',
      solution: 'AI provides real-time form feedback',
      targetUser: 'Fitness enthusiasts',
      problemImportance: 'High',
      uniqueness: 'Advanced computer vision',
      stage: 'MVP',
      validationGoal: ['Problem validation', 'Solution fit']
    };
    
    const questions = await generateQuestionsWithAI(testData);
    
    return NextResponse.json({ 
      status: 'ok',
      message: 'Question Generation API is working',
      timestamp: new Date().toISOString(),
      testQuestions: questions,
      isFallback: questions.length === FALLBACK_QUESTIONS.length && 
                  questions.every((q, i) => q === FALLBACK_QUESTIONS[i]),
      endpoints: {
        POST: '/api/generate-questions',
        GET: '/api/generate-questions'
      }
    });
  } catch (error: any) {
    return NextResponse.json({
      status: 'error',
      message: 'Error testing question generation',
      error: error.message,
      timestamp: new Date().toISOString(),
    }, { status: 500 });
  }
}
