// Chooses an approved answer. The model only picks from the list in answers.json or says
// "none of these"; it never writes text, so a visitor can't be told something that isn't in the list.
import DATA from './answers.json';

export const MODEL = 'clef-flash';
// How sure the model must be (0 to 1). Raise these to hand more questions to the team.
export const PICK_MIN = 0.5;
export const FIT_MIN = 0.5;
export const MAX_MESSAGE = 400;

const TIMEOUT_MS = 8000;
const BY_ID = new Map(DATA.answers.map(a => [a.id, a]));
const norm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const BY_QUESTION = new Map(DATA.answers.map(a => [norm(a.question), a]));

const CRITERIA = Object.fromEntries(DATA.answers.map(a => [a.id, `${a.question} (${a.matches})`]));
CRITERIA.person = 'The visitor asks to speak to, email or be called by a person or the team, or wants to complain';
CRITERIA.none = 'Anything else, or not clearly covered by another option: for example safety and crime, visas, insurance, ' +
  'health, weather, availability, deposits, refunds and cancellations, opening hours, jobs, a phone number, a named hotel, or a subject unrelated to travel';

export const opening = () => ({
  greeting: DATA.greeting,
  suggestions: DATA.suggestions.map(id => BY_ID.get(id).question)
});

const answer = a => ({ kind: 'answer', id: a.id, text: a.answer, link: a.link || null, offerTeam: !!a.partial });
const handover = reason => ({ kind: 'handover', reason, text: reason === 'person' ? '' : DATA[reason] });

async function ask(ai, state, questions) {
  let timer;
  const timeout = new Promise((_, no) => { timer = setTimeout(() => no(new Error('timeout')), TIMEOUT_MS); });
  try {
    const r = await Promise.race([ai.run(`@cf/cloudflare/${MODEL}`, { model: MODEL, state, questions }), timeout]);
    return r.answers;
  } finally { clearTimeout(timer); }
}

/** @param history earlier turns, oldest first: [{ from: 'visitor' | 'assistant', text }] */
export async function reply(ai, message, history = []) {
  const exact = BY_QUESTION.get(norm(message));
  if (exact) return answer(exact);

  const state = { earlier_messages: history, latest_visitor_message: message };
  try {
    const { topic } = await ask(ai, state, {
      topic: {
        type: 'choice',
        instructions: 'This is a chat on the website of NtuVela, a South African travel company. Which option covers what the visitor asks in latest_visitor_message? ' +
          'Use earlier_messages only to understand what it refers to. Choose none unless an option clearly covers it.',
        criteria: CRITERIA
      }
    });
    const sure = topic.probabilities[topic.choice] ?? 0;
    if (topic.choice === 'person' && sure >= PICK_MIN) return handover('person');
    const found = BY_ID.get(topic.choice);
    if (!found || sure < PICK_MIN) return handover('unknown');
    if (found.social || found.partial) return answer(found);

    // Second look: the right topic can still miss what was asked ("Do you plan safaris?" / "Is a safari safe?").
    const { fits } = await ask(ai, state, {
      fits: {
        type: 'noul',
        instructions: { question: 'Does reply fully answer everything the visitor asks in latest_visitor_message?', reply: found.answer },
        criteria: { true: 'The reply answers the whole question', false: 'Part of the question, or a detail the visitor asks for, is not answered by the reply' }
      }
    });
    return fits.noul >= FIT_MIN ? answer(found) : handover('unknown');
  } catch (e) {
    // Includes the daily free allowance running out (error 3036): the visitor goes to the team instead.
    console.error('chat model unavailable:', e && e.message);
    return handover('busy');
  }
}
