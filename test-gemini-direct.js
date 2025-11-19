require('dotenv').config({ path: '.env.local' });

async function testGeminiDirect() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log('🔑 API Key loaded successfully');
    
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: "Generate 3 survey questions about fitness apps. Return as a JSON array of strings."
          }]
        }]
      })
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('❌ API Error:', error);
      return;
    }

    const data = await response.json();
    console.log('✅ API Response:', JSON.stringify(data, null, 2));
    
    if (data.candidates && data.candidates[0]?.content?.parts) {
      const text = data.candidates[0].content.parts[0].text;
      console.log('\n📝 Generated Text:');
      console.log(text);
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

testGeminiDirect();
