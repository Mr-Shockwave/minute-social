# Architecture

One Next.js TypeScript app hosts the dashboard and server route handlers. The browser calls route handlers; external credentials remain server-only.

1. `/api/campaign` reads compact Markdown memory, fetches Octen trend sources and customer signals in parallel, then asks the OpenAI Responses API for a strict JSON campaign brief.
2. If OpenAI or Octen is unavailable, deterministic restaurant evidence and copy preserve the walkthrough. The response states `mode: "demo"`; it never misrepresents fallback material as live evidence.
3. `/api/memory` appends approved feedback to the immutable learning log and active preferences. `/api/publish` returns a real Composio connection handoff or a truthful connection-required state.
4. `/api/discord/interactions` validates Discord signatures when a public key is configured, handles PING, and defers supported commands to meet Discord interaction timing.

Responses continuation IDs are appropriate only for the active Discord refinement thread. Brand memory remains application-owned Markdown so it is inspectable and durable.

Sources: [OpenAI conversation state](https://developers.openai.com/api/docs/guides/conversation-state), [OpenAI tools](https://developers.openai.com/api/docs/guides/tools), [Discord interactions](https://docs.discord.com/developers/platform/interactions), [Octen quickstart](https://docs.octen.ai/introduction/getting-started/quickstart).
