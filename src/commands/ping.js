const { SlashCommandBuilder } = require('discord.js');
const { hasAdminRole } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('检查 Bot 延迟'),

  async execute(interaction) {
    await interaction.reply({
      content: `🏓 Pong! 延迟: ${interaction.client.ws.ping}ms`,
      ephemeral: true,
    });
  },
};
