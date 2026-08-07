import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Try models that have separate free-tier quotas
const modelsToTry = [
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-1.5-flash-8b',
  'gemini-pro',
];

for (const modelName of modelsToTry) {
  process.stdout.write(`Testing ${modelName}... `);
  try {
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent('Say: OK');
    const text = result.response.text();
    console.log(`✅ WORKS: ${text.substring(0, 50)}`);
  } catch (e) {
    const msg = e.message || '';
    if (msg.includes('404')) console.log('❌ 404 Not Found');
    else if (msg.includes('429')) console.log('⚠️  429 Rate Limited (quota exhausted)');
    else if (msg.includes('400')) console.log('❌ 400 Bad Request');
    else console.log('❌ Error:', msg.substring(0, 80));
  }
}
