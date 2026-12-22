import { MAX_MESSAGE, opening, reply } from '../_chat/brain.js';
import { cleanTurns, json, limiter, readJson, sameOrigin } from '../_chat/http.js';

const allowed = limiter(20, 60_000);

// What the chat window needs when it opens. `canSend` is false until Resend is set up.
export const onRequestGet = ({ env }) => json({ ...opening(), canSend: !!env.RESEND_API_KEY });

export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403);
  if (!allowed(request)) return json({ error: 'slow down' }, 429);
  const body = await readJson(request, 8000);
  const message = body && typeof body.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > MAX_MESSAGE) return json({ error: 'bad request' }, 400);
  return json(await reply(env.AI, message, cleanTurns(body.history, 4, MAX_MESSAGE)));
}
