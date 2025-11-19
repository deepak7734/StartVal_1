require('dotenv').config({ path: '.env.local' });
const OpenAI = require('openai');

console.log('Testing OpenAI API key:', process.env.OPENAI_API_KEY ? 'Key found' : 'No key found');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function testApi() {
  try {
    console.log('Testing OpenAI API...');
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: "Say 'Hello, World!'"
