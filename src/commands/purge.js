const { SlashCommandBuilder } = require('discord.js');
const { hasAdminRole } = require('../utils/permissions');
const { logAction } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('purge')
    .setDescription('删除频道消息')
    .addIntegerOption(option =>
      option.setName('count')
        .setDescription('要删除的消息数量（1-100）')
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(100),
    ),

  async execute(interaction) {
    const allowed = await hasAdminRole(interaction.member);
    if (!allowed) {
      return await interaction.reply({
        content: '❌ 你没有权限使用此命令。',
        ephemeral: true,
      });
    }

    const count = interaction.options.getInteger('count');

    try {
      const deleted = await interaction.channel.bulkDelete(count, true);
      await logAction(interaction.client, 'PURGE', interaction.user, null, `删除了 ${deleted.size} 条消息`);
      await interaction.reply({
        content: `✅ 已删除 ${deleted.size} 条消息。`,
        ephemeral: true,
      });
    } catch (error) {
      console.error('❌ 删除消息失败:', error);
      await interaction.reply({
        content: '❌ 删除消息失败，可能是超过 14 天的消息无法删除。',
        ephemeral: true,
      });
    }
  },
};
