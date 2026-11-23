import { initBotId } from 'botid/client/core';

// Vercel BotID: the only paid route, the assistant, is protected.
initBotId({
	protect: [{ path: '/api/ask', method: 'POST' }],
});
