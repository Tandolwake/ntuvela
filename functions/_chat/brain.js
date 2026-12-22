// Chooses an approved answer. The model only picks from the list in answers.json or says
// "none of these"; it never writes text, so a visitor can't be told something that isn't in the list.
import DATA from './answers.json';

export const MODEL = 'clef-flash';
// How sure the model must be (0 to 1). Raise these to hand more questions to the team.
export const PICK_MIN = 0.55;
export const FIT_MIN = 0.65;
// Above these, the question goes to the team: RISKY_MAX for safety, health and legal questions,
// MISSING_MAX for a detail the approved answer doesn't give. Lower them to hand over more.
export const RISKY_MAX = 0.5;
export const MISSING_MAX = 0.5;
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
const round = n => Math.round(n * 100) / 100;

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
    const { topic, risky } = await ask(ai, state, {
      topic: {
        type: 'choice',
        instructions: 'This is a chat on the website of NtuVela, a South African travel company. Which option covers what the visitor asks in latest_visitor_message? ' +
          'Use earlier_messages only to understand what it refers to. Choose none unless an option clearly covers it.',
        criteria: CRITERIA
      },
      risky: {
        type: 'noul',
        instructions: 'Does latest_visitor_message ask whether something or somewhere is safe or dangerous, or ask about crime, health, medicine, disability access, visas or the law?'
      }
    });
    const sure = topic.probabilities[topic.choice] ?? 0;
    if (topic.choice === 'person' && sure >= PICK_MIN) return handover('person');
    const found = BY_ID.get(topic.choice);
    // `scores` isn't shown to visitors. It helps when adjusting PICK_MIN and FIT_MIN.
    const scores = { topic: topic.choice, pick: round(sure), risky: round(risky.noul) };
    if (!found || sure < PICK_MIN) return { ...handover('unknown'), scores };
    if (risky.noul > RISKY_MAX && !found.social) return { ...handover('unknown'), scores };
    if (found.social || found.partial) return { ...answer(found), scores };

    // Second look: the right topic can still miss what was asked ("Do you plan safaris?" / "Is a safari safe?").
    const { fits, missing } = await ask(ai, state, {
      fits: {
        type: 'noul',
        instructions: { question: 'Would reply be a truthful and useful response to what the visitor asks in latest_visitor_message?', reply: found.answer },
        criteria: {
          true: 'The reply responds to the main thing the visitor wants to know, even if it is general',
          false: 'The visitor asks about something the reply does not mention, such as safety, a price, a date, a rule or a named place, and would be left without an answer'
        }
      },
      missing: {
        type: 'noul',
        instructions: { question: 'Does the visitor ask whether a particular thing, place, service, time or number is offered, and reply does not mention it?', reply: found.answer },
        criteria: {
          true: 'They name something specific, for example a yacht, a certain hotel or town, or how long something takes, and reply says nothing about it',
          false: 'Reply mentions what they ask about, or covers it as one of the kinds of thing it lists'
        }
      }
    });
    scores.fit = round(fits.noul);
    scores.missing = round(missing.noul);
    return { ...(fits.noul >= FIT_MIN && missing.noul <= MISSING_MAX ? answer(found) : handover('unknown')), scores };
  } catch (e) {
    // Includes the daily free allowance running out (error 3036): the visitor goes to the team instead.
    console.error('chat model unavailable:', e && e.message);
    return handover('busy');
  }
}
