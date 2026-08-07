import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const BASE = 'http://localhost:5000';

async function testAIGuide(message, history = []) {
  console.log(`\n--- Testing: "${message}" ---`);
  try {
    const res = await fetch(`${BASE}/api/ai-guide`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, context: { currentPage: 'chat' }, conversationHistory: history }),
    });
    const data = await res.json();
    if (data.success) {
      console.log('[SUCCESS] Response (first 200 chars):', data.response.substring(0, 200));
    } else {
      console.error('[FAIL]', data);
    }
  } catch (e) {
    console.error('[NETWORK ERROR]', e.message);
  }
}

// Test 1 - general knowledge
await testAIGuide('Why is the sky blue?');

// Test 2 - website context
await testAIGuide('What can I explore in IndiaVerse?');

// Test 3 - follow-up
await testAIGuide('Tell me about Kerala.', []);
