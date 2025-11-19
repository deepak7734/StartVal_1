const fetch = require('node-fetch');

const OPENROUTER_API_KEY = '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';
const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1';

async function listModels() {
  try {
    console.log('Fetching available models...');
    const response = await fetch(`${OPENROUTER_API_URL}/models`, {
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`
      }
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to fetch models: ${JSON.stringify(error)}`);
    }
    
    const data = await response.json();
    console.log('Available models:');
    data.data.forEach(model => {
      console.log(`- ${model.id} (${model.context_length} context length)`);
    });
    
    return data.data;
  } catch (error) {
    console.error('Error listing models:', error.message);
    return [];
  }
}

async function testOpenRouter() {
  try {
    console.log('Testing OpenRouter API...');
    
    // First, get available models
    const models = await listModels();
    if (models.length === 0) {
      console.error('No models available');
      return;
    }
    
    // Use the first available model that's not a chat model
    const model = models.find(m => m.id.includes('gpt'))?.id || models[0].id;
    console.log(`\nUsing model: ${model}`);
    
    const response = await fetch(`${OPENROUTER_API_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'StartVal'
      },
      body: JSON.stringify({
        model: model,
        messages: [
          {
            role: 'user',
            content: 'Generate 2 simple survey questions about fitness apps.'
          }
        ]
      })
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error('❌ OpenRouter API Error:', data);
      console.log('Status:', response.status, response.statusText);
      return;
    }

    console.log('✅ Success! Response:');
    console.log(JSON.stringify(data, null, 2));
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testOpenRouter();
