# API boundaries

## `POST /api/campaign`

Input: `{ goal: string, refinement?: string }` (8–500 characters). Output: `CampaignBrief`.

`CampaignBrief` contains `id`, `goal`, `mode`, `trendThesis`, normalized `evidence`, `customerSignals`, `audienceAngle`, `mainDraft`, five named `variants`, `cta`, `risks`, `proposedMemoryChange`, and `generatedAt`.

## `GET|POST /api/memory`

`GET` returns Markdown memory by file name. `POST` accepts `{ lesson: string }`, limits it to 280 characters, and appends it to the learning log and active preferences.

## `POST /api/publish`

Returns either `{ status: "ready" }` if a Composio integration is configured or `{ status: "connection_required" }`. It never declares that a post was published.

## `POST /api/discord/interactions`

Validates Ed25519 signatures when configured, responds to Discord PING, and defers known slash commands. A production worker owns the follow-up webhook edit.

OpenAI request schemas use `additionalProperties: false` and require every property, matching strict-mode requirements. Composio should use its current Sessions API (`create/use`, `session.tools`, `session.execute`, `session.authorize`) behind the publish adapter.

Sources: [OpenAI strict schemas](https://developers.openai.com/api/docs/guides/function-calling), [Composio Sessions](https://docs.composio.dev/reference/api-reference/tool-router).
