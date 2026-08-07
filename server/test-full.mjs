import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const BASE = 'http://localhost:5000';

async function test(label, message, history = []) {
  process.stdout.write(`\n[${label}]\nQ: "${message}"\n`);
  const res = await fetch(`${BASE}/api/ai-guide`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, context: { currentPage: 'chat' }, conversationHistory: history }),
  });
  const data = await res.json();
  if (data.success) {
    console.log(`✅ HTTP ${res.status} | Response: ${data.response.substring(0, 150).replace(/\n/g,' ')}...`);
  } else {
    console.error(`❌ HTTP ${res.status} | Error: ${data.error}`);
  }
  return data;
}

// Test 1 – General knowledge
await test('GENERAL KNOWLEDGE', 'Why is the sky blue?');

// Test 2 – Website context
await test('WEBSITE CONTEXT', 'What can I explore in IndiaVerse?');

// Test 3 – India knowledge
await test('INDIA KNOWLEDGE', 'Tell me about Kerala.');

// Test 4 – Follow-up with history
const t3res = await test('FOLLOWUP', 'What are some hidden gems in Kerala?', [
  { sender: 'user', text: 'Tell me about Kerala.' },
  { sender: 'bot',  text: 'Kerala is a beautiful state in South India known for its backwaters, lush greenery, and cultural heritage.' },
]);

// Test 5 – Trip planning
await test('TRIP PLANNING', 'How do I plan a trip on IndiaVerse?');

console.log('\n--- ALL TESTS COMPLETE ---');
