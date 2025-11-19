import fetch from 'node-fetch';

async function testGenerateQuestions() {
  const url = 'http://localhost:3000/api/generate-questions';
  
  const testData = {
    ideaOverview: "A platform for remote teams to collaborate asynchronously with AI-powered summaries",
    problem: "Remote teams struggle with timezone differences and information overload in synchronous communication tools",
    solution: "An async-first collaboration platform with AI summaries and smart scheduling",
    targetUser: "Remote-first companies with 10-500 employees",
    motivation: "To improve remote team productivity and reduce meeting fatigue",
    problemImportance: "Critical for distributed teams to maintain productivity across timezones",
    uniqueness: "Focus on async-first workflows with AI-powered context preservation",
    stage: "Prototype",
    validationGoal: ["Validate idea/problem", "Understand user interest"],
    industry: "SaaS/Remote Work Tools",
    tone: "professional",
    depth: "moderate"
  };

  try {
    console.log('Testing API endpoint:', url);
    
    // Test GET request first
    console.log('\n--- Testing GET request ---');
    const getResponse = await fetch(url);
    const getData = await getResponse.json();
    console.log('GET Response:', JSON.stringify(getData, null, 2));
    
    // Test POST request
    console.log('\n--- Testing POST request ---');
    const postResponse = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });
    
    const postData = await postResponse.json();
    console.log('Status:', postResponse.status);
    console.log('Response:', JSON.stringify(postData, null, 2));
    
  } catch (error) {
    console.error('Error testing endpoint:', error);
  }
}

testGenerateQuestions();
