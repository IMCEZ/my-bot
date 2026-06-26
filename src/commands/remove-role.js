const { SlashCommandBuilder } = require('discord.js');
const { hasAdminRole, canManageUser } = require('../utils/permissions');
const { logAction } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('remove-role')
    .setDescription('为成员移除身份组')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('目标成员')
        .setRequired(true),
    )
    .addRoleOption(option =>
      option.setName('role')
        .setDescription('要移除的身份组')
        .setRequired(true),
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('原因')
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
    const role = interaction.options.getRole('role');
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
        content: '❌ 无法管理该成员（权限不足或身份组等级不足）。',
        ephemeral: true,
      });
    }

    try {
      await targetMember.roles.remove(role, reason);
      await logAction(interaction.client, 'REMOVE_ROLE', interaction.user, targetUser, `身份组: ${role.name} - ${reason}`);
      await interaction.reply({
        content: `✅ 已为 ${targetUser.tag} 移除 ${role} 身份组。原因: ${reason}`,
        ephemeral: true,
      });
    } catch (error) {
      console.error('❌ 移除身份组失败:', error);
      await interaction.reply({
        content: '❌ 移除身份组失败，请检查权限。',
        ephemeral: true,
      });
    }
  },
};
