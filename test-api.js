// Quick test script to check if Gemini API is working
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Read API key from environment or use directly
const API_KEY = "AIzaSyCZhRM1bloqW2zZxj8adGgB8IHkCBD1m_g";

async function testGemini() {
  console.log("Testing Gemini API...");
  
  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = "Generate 3 simple survey questions for validating a meal planning app. Return only a JSON array of strings.";
    
    console.log("Sending request to Gemini...");
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log("\n✅ SUCCESS! Gemini API is working!");
    console.log("\nResponse:");
    console.log(text);
    
  } catch (error) {
    console.error("\n❌ ERROR:", error.message);
    if (error.message.includes("API_KEY_INVALID")) {
      console.error("\n🔑 Your API key is invalid. Please get a new one from:");
      console.error("https://makersuite.google.com/app/apikey");
    }
  }
}

testGemini();
