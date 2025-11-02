
import { GoogleGenerativeAI } from "@google/generative-ai";

// Access your API key (securely from environment variable)
const API_KEY = "AIzaSyCo10cIyfMKXy66-nCTfJIWKUPsXi2pNj8";

async function run(prompt) {
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });


  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  console.log(text);
  return response.text();
}

export default run;

