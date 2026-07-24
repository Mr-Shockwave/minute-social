# Implementation plan and rehearsal

## Build order

1. Seed Verdant Table memory and the dashboard shell.
2. Implement `/api/campaign` and deterministic fallbacks.
3. Add Octen, then OpenAI structured output.
4. Add refinement, learning, and visible activity/provenance.
5. Add Zendesk/Composio adapters and Discord PING/defer endpoint.
6. Rehearse the fallback path with network disabled.

## Acceptance scenario

Enter “Bring more Oakland workers in for a vegetarian weekday lunch.” The brief must show two signals, two sources, a main draft, all five variants, risks, and an explicit CTA. Refine with “Less salesy; make vegetarian options unmistakable.” The preferences file must contain that new lesson and the next draft must reflect it. Publish must be a connection handoff, not a fake publish confirmation.

## Setup

Copy `.env.example` to `.env.local`. `OPENAI_API_KEY` enables live drafting; `OCTEN_API_KEY` enables live search. The demo works without either. Add `DISCORD_PUBLIC_KEY` before exposing the interaction route. Set Composio/Zendesk secrets only on the deployment platform.

## 90-second script

“Verdant Table gets a customer request: make vegetarian lunch easier to spot. GrowthOS checks the current conversation, brings sources and customer signals into one traceable brief, and creates channel-specific copy. I tell it to be less salesy; it changes the copy and remembers the rule. Once I approve, it hands me to a connected publishing account—nothing is sent without my consent.”

| Dependency unavailable | Demo behavior |
| --- | --- |
| OpenAI | deterministic, visibly demo-mode brief |
| Octen | seeded sources labelled demo mode |
| Zendesk | seeded ticket signals |
| Composio | explicit connect-to-publish message |
| Discord | dashboard walkthrough remains complete |
