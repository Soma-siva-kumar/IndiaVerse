import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

console.log('[Gemini] API key configured:', !!process.env.GEMINI_API_KEY);
console.log('[Gemini] Key starts with:', process.env.GEMINI_API_KEY?.substring(0, 6) + '...');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Test 1: simple generateContent (no chat)
console.log('\n--- Test 1: generateContent with gemini-1.5-flash ---');
try {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const result = await model.generateContent('Say hello in one sentence.');
  const text = result.response.text();
  console.log('[Gemini] SUCCESS:', text);
} catch(e) {
  console.error('[Gemini] FAILED:', e.message);
}

// Test 2: startChat with systemInstruction as string
console.log('\n--- Test 2: startChat with systemInstruction (string) ---');
try {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const chat = model.startChat({
    systemInstruction: 'You are a helpful assistant.',
    history: [],
  });
  const result = await chat.sendMessage('Why is the sky blue?');
  const text = result.response.text();
  console.log('[Gemini] CHAT SUCCESS:', text.substring(0, 100) + '...');
} catch(e) {
  console.error('[Gemini] CHAT FAILED:', e.message);
}

// Test 3: startChat with systemInstruction as object
console.log('\n--- Test 3: startChat with systemInstruction (object) ---');
try {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const chat = model.startChat({
    systemInstruction: { role: 'system', parts: [{ text: 'You are a helpful assistant.' }] },
    history: [],
  });
  const result = await chat.sendMessage('What is 2 + 2?');
  const text = result.response.text();
  console.log('[Gemini] CHAT OBJ SUCCESS:', text.substring(0, 100) + '...');
} catch(e) {
  console.error('[Gemini] CHAT OBJ FAILED:', e.message);
}

// Test 4: gemini-flash-latest
console.log('\n--- Test 4: gemini-flash-latest model ---');
try {
  const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
  const result = await model.generateContent('Say hello.');
  const text = result.response.text();
  console.log('[Gemini] FLASH-LATEST SUCCESS:', text.substring(0, 100));
} catch(e) {
  console.error('[Gemini] FLASH-LATEST FAILED:', e.message);
}
