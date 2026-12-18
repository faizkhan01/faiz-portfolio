// Vercel serverless function for POST /api/chat.
// The chat logic lives in server.mjs so `npm start` keeps working locally.
import { handleChat } from '../server.mjs';

export default async function chat(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    response.statusCode = 405;
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  try {
    await handleChat(request, response);
  } catch (error) {
    console.error('[api/chat]', error);
    if (!response.headersSent) {
      response.statusCode = 500;
      response.setHeader('Content-Type', 'application/json; charset=utf-8');
      response.end(JSON.stringify({ error: 'Unexpected server error' }));
    } else {
      response.end();
    }
  }
}
