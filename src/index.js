import express from 'express';
import { env } from './config/env.js';
import webhookRoutes from './controllers/webhookController.js';

const app = express();

// Twilio sends data as URL-encoded forms, not raw JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set up the webhook route
app.use('/webhook', webhookRoutes);

// Start the server
app.listen(env.port, () => {
  console.log(`🚀 Welfare Bot Server is running on http://localhost:${env.port}`);
  console.log(`⏳ Waiting for incoming WhatsApp messages on /webhook...`);
});