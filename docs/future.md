# Future work

After the demo, add authentication and tenant isolation, real Zendesk ticket retrieval, Composio Sessions-based account connection and publish execution, a durable job queue for Discord follow-ups, scheduled campaigns, analytics and outcome attribution, image workflow, and evaluation fixtures.

Production hardening also needs encrypted secrets, rate limits, idempotency keys, audit logs, user-managed memory deletion, source-quality policy, moderation, and a human approval ledger. Do not add these features during the demo build unless they replace an existing unstable dependency.

Zendesk’s social messaging and AI APIs have product/channel constraints, so its role remains customer-feedback intake until a verified account and channel configuration exists.

Sources: [Zendesk social messaging](https://support.zendesk.com/hc/en-us/articles/4408831648794-Getting-started-with-social-messaging), [shadcn/ui Next.js setup](https://ui.shadcn.com/docs/installation/next).
