const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function testGemini() {
  try {
    // Check if API key is loaded
    if (!process.env.GEMINI_API_KEY) {
      console.error('❌ GEMINI_API_KEY is not set in environment variables');
      console.log('Please make sure you have a .env file with GEMINI_API_KEY=your_key_here');
      return;
    }

    console.log('✅ GEMINI_API_KEY is set');
    
    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    // Test prompt
    const prompt = `Generate 3 survey questions about fitness apps. Return as a JSON array of strings.`;
    
    console.log('\nSending request to Gemini API...');
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('\n✅ Raw response from Gemini:');
    console.log(text);

    // Try to parse the response
    try {
      const jsonString = text.replace(/```json\n|```/g, '').trim();
      const questions = JSON.parse(jsonString);
      console.log('\n✅ Successfully parsed response:');
      console.log(questions);
    } catch (e) {
      console.error('\n❌ Error parsing response as JSON:', e.message);
      console.log('\nTrying to extract questions from text...');
      const questionRegex = /\d+[).]\s*(.*?)(?=\n\d+[).]|$)/gs;
      const matches = [...text.matchAll(questionRegex)];
      if (matches.length > 0) {
        console.log('\n✅ Extracted questions:');
        console.log(matches.map(match => match[1].trim()));
      } else {
        console.log('\n❌ Could not extract questions from response');
      }
    }
  } catch (error) {
    console.error('\n❌ Error calling Gemini API:');
    console.error(error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

testGemini();
