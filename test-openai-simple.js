require('dotenv').config({ path: '.env.local' });
const fetch = require('node-fetch');

const API_KEY = process.env.OPENAI_API_KEY;
const API_URL = 'https://api.openai.com/v1/chat/completions';

async function testOpenAI() {
  console.log('Testing OpenAI API...');
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: 'Say "Hello, World!"' }],
        max_tokens: 50
      })
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error('❌ Error from OpenAI API:', data.error || 'Unknown error');
      console.log('Status:', response.status, response.statusText);
      return;
    }

    console.log('✅ Success! Response:');
    console.log(JSON.stringify(data, null, 2));
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testOpenAI();
