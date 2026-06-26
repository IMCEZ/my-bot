const { SlashCommandBuilder } = require('discord.js');
const { hasAdminRole, canManageUser } = require('../utils/permissions');
const { logAction } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('禁言成员（超时）')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('要禁言的成员')
        .setRequired(true),
    )
    .addIntegerOption(option =>
      option.setName('duration')
        .setDescription('禁言时长（秒）')
        .setRequired(true)
        .setMinValue(60)
        .setMaxValue(2419200), // Discord 限制最多 28 天
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('禁言原因')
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
    const duration = interaction.options.getInteger('duration');
    const reason = interaction.options.getString('reason') || '无原因';
    const targetMember = await interaction.guild.members.fetch(targetUser.id).catch(() => null);

    if (!targetMember) {
      return await interaction.reply({
        content: '❌ 无法找到该成员。',
        ephemeral: true,
      });
    }

    const canManage = await canManageUser(interaction.member, targetMember);
    if (!canManage) {
      return await interaction.reply({
        content: '❌ 无法禁言该成员（权限不足或身份组等级不足）。',
        ephemeral: true,
      });
    }

    try {
      await targetMember.timeout(duration * 1000, reason);
      await logAction(interaction.client, 'TIMEOUT', interaction.user, targetUser, `${duration}秒 - ${reason}`);
      await interaction.reply({
        content: `✅ 已禁言 ${targetUser.tag} ${duration} 秒。原因: ${reason}`,
        ephemeral: true,
      });
    } catch (error) {
      console.error('❌ 禁言失败:', error);
      await interaction.reply({
        content: '❌ 禁言失败，请检查权限。',
        ephemeral: true,
      });
    }
  },
};
