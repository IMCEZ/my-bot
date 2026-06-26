const { SlashCommandBuilder } = require('discord.js');
const { hasAdminRole } = require('../utils/permissions');
const { logAction } = require('../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('slowmode')
    .setDescription('设置频道慢速模式')
    .addIntegerOption(option =>
      option.setName('seconds')
        .setDescription('秒数（0 = 禁用）')
        .setRequired(true)
        .setMinValue(0)
        .setMaxValue(21600), // Discord 限制最多 6 小时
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

    const seconds = interaction.options.getInteger('seconds');
    const reason = interaction.options.getString('reason') || '无原因';
    const channel = interaction.channel;

    try {
      await channel.setRateLimitPerUser(seconds, reason);
      await logAction(interaction.client, 'SLOWMODE', interaction.user, null, `频道: ${channel.name}, 时间: ${seconds}s - ${reason}`);

      const status = seconds === 0 ? '已禁用' : `已设置为 ${seconds} 秒`;
      await interaction.reply({
        content: `⏱️ 频道 ${channel} 慢速模式${status}。原因: ${reason}`,
        ephemeral: true,
      });
    } catch (error) {
      console.error('❌ 设置慢速模式失败:', error);
      await interaction.reply({
        content: '❌ 设置慢速模式失败，请检查权限。',
        ephemeral: true,
      });
    }
  },
};
