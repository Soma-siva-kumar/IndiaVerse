import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const BASE = 'http://localhost:5000';

async function test(label, message, history) {
  process.stdout.write(`\n[${label}]\nQ: "${message}" | history entries: ${history.length}\n`);
  const res = await fetch(`${BASE}/api/ai-guide`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, context: { currentPage: 'chat' }, conversationHistory: history }),
  });
  const data = await res.json();
  if (data.success) {
    console.log(`✅ HTTP ${res.status} | ${data.response.substring(0, 120).replace(/\n/g,' ')}...`);
  } else {
    console.error(`❌ HTTP ${res.status} | ${data.error}`);
  }
}

// This is EXACTLY what the UI sends on first message:
// history = [ { sender: 'bot', text: 'Namaste! Welcome...' } ]  <-- starts with bot!
const greetingOnlyHistory = [
  { sender: 'bot', text: "Namaste! Welcome to IndiaVerse AI Heritage Guide! I'm here to help you discover India's incredible cultural heritage." }
];
await test('FIRST MESSAGE (bot greeting in history)', 'Why is the sky blue?', greetingOnlyHistory);

// Second message — user+bot in history
const fullHistory = [
  { sender: 'bot',  text: "Namaste! Welcome to IndiaVerse!" },
  { sender: 'user', text: 'Why is the sky blue?' },
  { sender: 'bot',  text: 'The sky is blue due to Rayleigh scattering.' },
];
await test('SECOND MESSAGE (full history)', 'Tell me more about scattering.', fullHistory);

// Empty history
await test('EMPTY HISTORY', 'What is IndiaVerse?', []);

console.log('\n✅ All UI-simulation tests complete.');
