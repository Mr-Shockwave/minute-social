# Agent design

GrowthOS uses one bounded orchestrator rather than an autonomous agent swarm:

1. Retrieve the small brand, audience, goals, preferences, and learning files.
2. Gather normalized Octen evidence and Zendesk-derived customer signals.
3. Compose a schema-constrained `CampaignBrief` with one main draft, five platform variants, risks, citations, and a proposed learning.
4. Persist a learning only on explicit refinement/approval feedback.

The output contract is deliberately strict: `trendThesis`, `evidence`, `audienceAngle`, `mainDraft`, platform variants, `cta`, `risks`, and `proposedMemoryChange`. Strict function/JSON schemas prevent brittle UI parsing; OpenAI recommends strict schemas for reliable tool calls.

Source: [OpenAI function calling strict mode](https://developers.openai.com/api/docs/guides/function-calling).
