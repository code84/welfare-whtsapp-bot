import dotenv from 'dotenv';
dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  console.error("❌ ERROR: GEMINI_API_KEY is missing in your .env file!");
  process.exit(1);
}

export const env = {
  geminiApiKey: process.env.GEMINI_API_KEY,
  port: process.env.PORT || 5000
};