require('dotenv').config();
const { REST, Routes } = require('discord.js');
const { commands } = require('../src/commands');

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;
const guildId = process.env.GUILD_ID;

if (!token || !clientId) {
  console.error('请在 .env 中设置 DISCORD_TOKEN 和 CLIENT_ID。');
  process.exit(1);
}

const rest = new REST().setToken(token);
const body = commands.map((command) => command.toJSON());

async function main() {
  const useGuild = process.argv.includes('--guild');

  if (useGuild) {
    if (!guildId) {
      console.error('注册服务器指令需要设置 GUILD_ID。');
      process.exit(1);
    }

    await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body });
    console.log(`已在服务器 ${guildId} 注册 ${body.length} 条指令。`);
    return;
  }

  await rest.put(Routes.applicationCommands(clientId), { body });
  console.log(`已全局注册 ${body.length} 条指令（最多约 1 小时生效）。`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
