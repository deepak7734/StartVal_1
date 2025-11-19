const fetch = require('node-fetch');

const OPENROUTER_API_KEY = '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';
const TEST_URL = 'https://openrouter.ai/api/v1/auth/key';

async function testApiKey() {
  try {
    console.log('Testing OpenRouter API key...');
    
    const response = await fetch(TEST_URL, {
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`
      }
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error('❌ API Key Error:', data);
      console.log('Status:', response.status, response.statusText);
      return;
    }

    console.log('✅ API Key is valid!');
    console.log('Key Details:');
    console.log('- User ID:', data.user?.id || 'Unknown');
    console.log('- Name:', data.user?.name || 'Unknown');
    console.log('- Email:', data.user?.email || 'Unknown');
    
  } catch (error) {
    console.error('❌ Error testing API key:', error.message);
  }
}

testApiKey();
