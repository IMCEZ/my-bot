const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
const config = require('./config');

const commands = [];
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);
  if ('data' in command) {
    commands.push(command.data.toJSON());
  }
}

const rest = new REST().setToken(config.token);

(async () => {
  try {
    console.log(`🔄 正在注册 ${commands.length} 个命令...`);

    const deployMode = process.argv[2] || 'guild';

    if (deployMode === 'guild') {
      if (!config.guildId) {
        throw new Error('缺少 GUILD_ID，请检查 .env 文件');
      }
      await rest.put(
        Routes.applicationGuildCommands(config.clientId, config.guildId),
        { body: commands },
      );
      console.log(`✅ 命令已注册到服务器 ${config.guildId}（即时生效）`);
    } else if (deployMode === 'global') {
      await rest.put(
        Routes.applicationCommands(config.clientId),
        { body: commands },
      );
      console.log('✅ 命令已全局注册（需要 1 小时生效）');
    }
  } catch (error) {
    console.error('❌ 命令注册失败:', error);
  }
})();
