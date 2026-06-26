const { SlashCommandBuilder } = require('discord.js');
const { getAdminRole, hasAdminRole } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('settings')
    .setDescription('查看当前授权身份组设置'),

  async execute(interaction) {
    const guildId = interaction.guildId;
    const adminRoleId = await getAdminRole(guildId);

    if (!adminRoleId) {
      return await interaction.reply({
        content: '📋 当前未设置 Bot 管理员身份组。请使用 `/admin-role` 设置。',
        ephemeral: true,
      });
    }

    const role = await interaction.guild.roles.fetch(adminRoleId).catch(() => null);

    await interaction.reply({
      content: `📋 当前 Bot 管理员身份组: ${role ? `${role}` : '身份组已删除（ID: ' + adminRoleId + '）'}`,
      ephemeral: true,
    });
  },
};
