const config = require('../config');

async function logAction(client, action, user, targetUser, details) {
  const logChannelId = config.logChannelId;
  if (!logChannelId) return;

  try {
    const channel = await client.channels.fetch(logChannelId);
    if (!channel || !channel.isTextBased()) return;

    const embed = {
      color: 0x2f3136,
      title: `📋 ${action}`,
      fields: [
        { name: '执行人', value: `${user.tag} (${user.id})`, inline: true },
        { name: '目标', value: targetUser ? `${targetUser.tag} (${targetUser.id})` : '无', inline: true },
        { name: '详情', value: details || '无', inline: false },
      ],
      timestamp: new Date(),
    };

    await channel.send({ embeds: [embed] });
  } catch (error) {
    console.error('❌ 日志记录失败:', error);
  }
}

module.exports = { logAction };
