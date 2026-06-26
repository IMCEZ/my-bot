const { SlashCommandBuilder } = require('discord.js');
const { hasAdminRole, canManageUser } = require('../utils/permissions');
const { logAction } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('封禁成员')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('要封禁的成员')
        .setRequired(true),
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('封禁原因')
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
        content: '❌ 无法封禁该成员（权限不足或身份组等级不足）。',
        ephemeral: true,
      });
    }

    try {
      await interaction.guild.bans.create(targetUser.id, { reason });
      await logAction(interaction.client, 'BAN', interaction.user, targetUser, reason);
      await interaction.reply({
        content: `✅ 已封禁 ${targetUser.tag}。原因: ${reason}`,
        ephemeral: true,
      });
    } catch (error) {
      console.error('❌ 封禁失败:', error);
      await interaction.reply({
        content: '❌ 封禁失败，请检查权限。',
        ephemeral: true,
      });
    }
  },
};
