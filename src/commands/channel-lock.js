const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { hasAdminRole } = require('../utils/permissions');
const { logAction } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('channel-lock')
    .setDescription('锁定频道（禁止所有人发言）')
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('锁定原因')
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

    const reason = interaction.options.getString('reason') || '无原因';
    const channel = interaction.channel;

    try {
      await channel.permissionOverwrites.edit(interaction.guildId, {
        SendMessages: false,
      }, reason);

      await logAction(interaction.client, 'LOCK', interaction.user, null, `频道: ${channel.name} - ${reason}`);
      await interaction.reply({
        content: `🔒 已锁定频道 ${channel}。原因: ${reason}`,
        ephemeral: true,
      });
    } catch (error) {
      console.error('❌ 锁定频道失败:', error);
      await interaction.reply({
        content: '❌ 锁定频道失败，请检查权限。',
        ephemeral: true,
      });
    }
  },
};
