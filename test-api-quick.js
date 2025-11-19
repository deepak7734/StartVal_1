// Quick test for generate-questions API
const fetch = require('node-fetch');

async function testAPI() {
  try {
    console.log('Testing /api/generate-questions...\n');
    
    const testData = {
      ideaOverview: 'AI-powered fitness app that provides real-time form correction',
      problem: 'People struggle with proper form during workouts, leading to injuries',
      solution: 'AI analyzes form in real-time and provides instant feedback',
      targetUser: 'Fitness enthusiasts and gym-goers',
      problemImportance: 'High - injuries are common and costly',
      uniqueness: 'Advanced computer vision with real-time feedback',
      stage: 'MVP',
      validationGoal: ['Problem validation', 'Solution fit', 'Willingness to pay']
    };
    
    const response = await fetch('http://localhost:3000/api/generate-questions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData),
    });
    
    const data = await response.json();
    
    console.log('Status:', response.status);
    console.log('Success:', data.success);
    console.log('Is Fallback:', data.isFallback);
    console.log('Questions Count:', data.questions?.length || 0);
    console.log('Message:', data.message);
    
    if (data.questions && data.questions.length > 0) {
      console.log('\n✅ Questions received:');
      data.questions.slice(0, 3).forEach((q, i) => {
        console.log(`${i + 1}. ${q}`);
      });
      if (data.questions.length > 3) {
        console.log(`... and ${data.questions.length - 3} more`);
      }
    } else {
      console.log('\n❌ No questions received');
    }
    
    if (data.error) {
      console.log('\n⚠️ Error:', data.error);
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testAPI();

