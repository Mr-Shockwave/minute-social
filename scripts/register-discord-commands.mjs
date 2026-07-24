const required = ["DISCORD_APPLICATION_ID", "DISCORD_BOT_TOKEN"];
for (const name of required) if (!process.env[name]) throw new Error(`${name} is required`);

const commands = [
  { name: "campaign", description: "Research and draft a campaign", options: [
    { name: "topic", description: "What should GrowthOS write about?", type: 3, required: true },
    { name: "style", description: "Optional style preference", type: 3, required: false },
    { name: "reference_url", description: "Optional reference URL", type: 3, required: false }
  ] },
  { name: "improve", description: "Improve a campaign and remember feedback", options: [
    { name: "topic", description: "The campaign topic", type: 3, required: true },
    { name: "feedback", description: "What should change?", type: 3, required: true },
    { name: "style", description: "Optional style preference", type: 3, required: false }
  ] },
  { name: "trend", description: "Research a current trend", options: [{ name: "topic", description: "Topic to research", type: 3, required: true }] },
  { name: "memory", description: "Show active GrowthOS writing preferences" }
];

const applicationId = process.env.DISCORD_APPLICATION_ID;
const guildId = process.env.DISCORD_GUILD_ID;
const url = guildId ? `https://discord.com/api/v10/applications/${applicationId}/guilds/${guildId}/commands` : `https://discord.com/api/v10/applications/${applicationId}/commands`;
const response = await fetch(url, { method: "PUT", headers: { authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`, "content-type": "application/json" }, body: JSON.stringify(commands) });
if (!response.ok) throw new Error(`Discord command registration failed (${response.status}): ${await response.text()}`);
console.log(`Registered ${commands.length} ${guildId ? "guild" : "global"} commands.`);
