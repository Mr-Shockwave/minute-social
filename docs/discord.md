# Discord interface

Commands are registered as slash commands:

- `/campaign goal:<text>` — deferred acknowledgement, then a campaign card with evidence and action buttons.
- `/refine feedback:<text>` — continue the active campaign, highlight the revised copy, and append the lesson.
- `/trend topic:<text>` — return a compact Octen evidence report.
- `/memory` — return the active preference summary privately.

Buttons: **Approve**, **Refine**, **Show sources**, and **Publish**. Publish opens the Composio connection/handoff only after approval.

Discord must receive an initial interaction response within a few seconds, so the handler returns deferred type `5`; failures should be ephemeral. The deployed follow-up worker should edit `@original` after generation. This repository implements validated PING/defer handling and keeps dashboard generation as the reliable demo path.

Source: [Discord receiving and responding to interactions](https://docs.discord.com/developers/interactions/receiving-and-responding).
