const { SlashCommandBuilder } = require('discord.js');
const { hasAdminRole } = require('../utils/permissions');
const { logAction } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unban')
    .setDescription('解除成员封禁')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('要解除封禁的用户')
        .setRequired(true),
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('解除封禁原因')
        .setRequired(false),
    ),

  async execute(interaction) {
    const allowed = await hasAdminRole(interaction.member);
    if (!allowed) {
      return await interaction.reply({
        content: '❌ 你没有权限使用此命令。',
        ephemeral: true,
      });
    }

    const targetUser = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason') || '无原因';

    try {
      await interaction.guild.bans.remove(targetUser.id, reason);
      await logAction(interaction.client, 'UNBAN', interaction.user, targetUser, reason);
      await interaction.reply({
        content: `✅ 已解除 ${targetUser.tag} 的封禁。原因: ${reason}`,
        ephemeral: true,
      });
    } catch (error) {
      console.error('❌ 解禁失败:', error);
      await interaction.reply({
        content: '❌ 解禁失败（可能该用户未被封禁）。',
        ephemeral: true,
      });
    }
  },
};
