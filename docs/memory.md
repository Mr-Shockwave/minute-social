# Markdown memory

`data/memory/<workspace>/` is the demo tenant boundary.

- `brand.md`: identity, offer, voice, and prohibitions.
- `audience.md`: target people and motivations.
- `goals.md`: current campaign goals.
- `examples.md`: approved copy examples.
- `preferences.md`: active, concise instructions used on every draft.
- `learning-log.md`: append-only dated history of accepted feedback.

Read order is brand → audience → goals → preferences → examples → latest relevant learning. Only explicit feedback can write memory. A write appends a short sanitized bullet to both the historical log and active preferences, making the change visible and reversible by editing Markdown.

This follows the useful distinction between durable profile memory and an append-only episodic record, while keeping the hackathon implementation transparent.
