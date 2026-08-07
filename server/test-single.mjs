import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const BASE = 'http://localhost:5000';

console.log('\n--- Single test: "Why is the sky blue?" ---');
const res = await fetch(`${BASE}/api/ai-guide`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: 'Why is the sky blue?',
    context: { currentPage: 'chat' },
    conversationHistory: [],
  }),
});
const data = await res.json();
if (data.success) {
  console.log('[SUCCESS] HTTP', res.status);
  console.log('Response:', data.response.substring(0, 300));
} else {
  console.error('[FAIL] HTTP', res.status, data);
}
