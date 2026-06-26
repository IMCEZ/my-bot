const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { getAdminRole, setAdminRole } = require('../utils/permissions');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('admin-role')
    .setDescription('设置授权身份组（仅 Discord 管理员可用）')
    .addRoleOption(option =>
      option.setName('role')
        .setDescription('选择要授权为 Bot 管理员的身份组')
        .setRequired(true),
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    const role = interaction.options.getRole('role');
    const guildId = interaction.guildId;

    await setAdminRole(guildId, role.id);

    await interaction.reply({
      content: `✅ 已设置 ${role} 为 Bot 管理员身份组。`,
      ephemeral: true,
    });
  },
};
