const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const client = new Client({ intents: [3276799] }); // Full Intents

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    // 1. Fetch settings from your dashboard DB here
    const prefix = "!"; 

    // 2. Simple Command Handler
    if (message.content.startsWith(`${prefix}help`)) {
        const embed = new EmbedBuilder()
            .setTitle("Bot Commands")
            .setDescription("Use the Dashboard to configure these categories:")
            .addFields(
                { name: "🛡️ Security", value: "Anti-nuke, Anti-link", inline: true },
                { name: "👋 Welcomer", value: "Auto-role, Join msg", inline: true },
                { name: "🤖 AI", value: "Chat-GPT integration", inline: true }
            )
            .setColor("#5865F2");
        
        message.reply({ embeds: [embed] });
    }
});

client.login("MTQ4NDQyMTYxNDU5NzcwNTc3OA.GdZy-w.KAYz2hlDEmBSymGxwBj-65pf4xdcGgp4ugt3Mc");