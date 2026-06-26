const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { hasAdminRole, canManageUser } = require('../utils/permissions');
const { logAction } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('踢出成员')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('要踢出的成员')
        .setRequired(true),
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('踢出原因')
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
        content: '❌ 无法踢出该成员（权限不足或身份组等级不足）。',
        ephemeral: true,
      });
    }

    try {
      await targetMember.kick(reason);
      await logAction(interaction.client, 'KICK', interaction.user, targetUser, reason);
      await interaction.reply({
        content: `✅ 已踢出 ${targetUser.tag}。原因: ${reason}`,
        ephemeral: true,
      });
    } catch (error) {
      console.error('❌ 踢出失败:', error);
      await interaction.reply({
        content: '❌ 踢出失败，请检查权限。',
        ephemeral: true,
      });
    }
  },
};
