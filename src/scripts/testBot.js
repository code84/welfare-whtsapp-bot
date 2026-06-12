import readline from 'readline';
import { getSession } from '../services/session.js';
import { processUserMessage } from '../services/orchestrator.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const TEST_USER = '919876543210'; // Simulated WhatsApp Phone Number
const session = getSession(TEST_USER);

console.log('🤖 Welfare Bot Terminal Test Harness');
console.log('-------------------------------------------');
console.log('Type your query to start (e.g., "Mujhe farming me help chahiye" or "I need a house")\n');

async function handleInput() {
  rl.question('👤 You: ', async (userInput) => {
    if (userInput.toLowerCase() === 'exit') {
      rl.close();
      return;
    }

    try {
      console.log('🤖 Bot is thinking...');
      const response = await processUserMessage(session, userInput);
      console.log(`\n🤖 Bot:\n${response}\n`);
      console.log(`[Current Stage: ${session.stage} | Pending Param: ${session.pendingParam || 'None'}]\n`);
    } catch (error) {
      console.error('❌ Error handling message:', error);
    }

    handleInput(); // Loop to continue conversation
  });
}

handleInput();