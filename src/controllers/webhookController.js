import express from 'express';
import { getSession } from '../services/session.js';
import { processUserMessage } from '../services/orchestrator.js';

const router = express.Router();

// NEW: Helper function to make text safe for Twilio XML format
function escapeXML(unsafeText) {
  return unsafeText.replace(/[<>&'"]/g, function (c) {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;'; // This fixes the "Agriculture & Farming" bug!
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

router.post('/', async (req, res) => {
  const userPhone = req.body.From;
  const userMessage = req.body.Body;

  if (!userPhone || !userMessage) {
    return res.status(400).send('Missing WhatsApp parameters');
  }

  console.log(`\n📱 Received message from ${userPhone}: "${userMessage}"`);

  try {
    const session = getSession(userPhone);
    const botResponse = await processUserMessage(session, userMessage);

    console.log(`🤖 Replying: ${botResponse.substring(0, 50).replace(/\n/g, ' ')}...`);

    // Clean the text before giving it to Twilio
    const safeResponse = escapeXML(botResponse);

    res.set('Content-Type', 'text/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
      <Response>
        <Message>${safeResponse}</Message>
      </Response>
    `);
  } catch (error) {
    console.error('❌ Error processing webhook:', error);
    res.status(500).send(`
      <Response>
        <Message>Server is busy. Please try again.</Message>
      </Response>
    `);
  }
});

export default router;