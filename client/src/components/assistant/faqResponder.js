// The predefined-answers responder behind Ask 5Spice. Everything runs in the
// browser: no API, no network, no cost.
//
// The chat window only talks to a responder through this shape, so a later
// phase can swap in a different one (e.g. a server-side AI endpoint) without
// changing the interface:
//
//   responder.suggestions  [{ id, question }]  quick questions to offer
//   responder.respond({ text, topicId, history })
//       -> Promise<{ text: string[], actions: Action[], suggestions?: [...] }>
//
// `history` is the conversation so far ([{ role, text }]); this responder
// ignores it, an AI one would send it along. Actions are described in
// knowledge.js.

import { answerTopic, fallbackReply, TOPICS } from './knowledge';

const words = (text) => text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(Boolean);

// The topic whose keywords best match the question, or null. A word in a
// topic's `strong` list counts three times as much as one in `keywords`.
export const matchTopic = (text) => {
    const asked = new Set(words(text));
    let best = null;
    let bestScore = 0;
    for (const topic of TOPICS) {
        const score = topic.keywords.filter((keyword) => asked.has(keyword)).length
            + 3 * (topic.strong ?? []).filter((keyword) => asked.has(keyword)).length;
        if (score > bestScore) {
            best = topic;
            bestScore = score;
        }
    }
    return best;
};

const suggestions = TOPICS.map(({ id, question }) => ({ id, question }));

export const faqResponder = {
    suggestions,
    respond: async ({ text = '', topicId } = {}) => {
        const topic = topicId ? TOPICS.find((entry) => entry.id === topicId) : matchTopic(text);
        if (!topic) return { ...fallbackReply(), suggestions };
        return answerTopic(topic.id);
    },
};
