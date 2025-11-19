require('dotenv').config({ path: '.env.local' });

console.log('Environment variables:');
console.log('GEMINI_API_KEY exists:', !!process.env.GEMINI_API_KEY);
console.log('Key length:', process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.length : 0, 'characters');

// Simple check if the key looks like a Gemini API key
if (process.env.GEMINI_API_KEY) {
  console.log('Key format looks valid:', /^AIza[\w-]{35,}$/.test(process.env.GEMINI_API_KEY) ? '✅' : '❌');
}
