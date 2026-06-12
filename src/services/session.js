// Simple in-memory session store mapped by user's phone number
const sessions = new Map();

export function getSession(userId) {
  if (!sessions.has(userId)) {
    sessions.set(userId, {
      stage: 'WELCOME',               // WELCOME, RECOMMEND, SCREENING, COMPLETED
      matchedSchemes: [],            
      currentSchemeIndex: 0,         
      answers: {},                   
      pendingParam: null,            
      lastQuestionPrompt: '',
      lastDiscussedScheme: null      // NEW: Remembers context for follow-up questions like "What is this?"
    });
  }
  return sessions.get(userId);
}

export function clearSession(userId) {
  sessions.delete(userId);
}