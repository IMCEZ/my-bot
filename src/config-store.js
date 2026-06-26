const fs = require('node:fs');
const path = require('node:path');

const dataDir = path.join(process.cwd(), 'data');
const configPath = path.join(dataDir, 'guild-config.json');

function readStore() {
  if (!fs.existsSync(configPath)) {
    return {};
  }

  return JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

function writeStore(store) {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(configPath, `${JSON.stringify(store, null, 2)}\n`, 'utf8');
}

function getGuildConfig(guildId) {
  const store = readStore();
  return store[guildId] ?? {};
}

function getAdminRoleId(guildId) {
  return getGuildConfig(guildId).adminRoleId || process.env.ADMIN_ROLE_ID || null;
}

function setAdminRoleId(guildId, roleId) {
  const store = readStore();
  store[guildId] = {
    ...store[guildId],
    adminRoleId: roleId,
  };
  writeStore(store);
}

module.exports = {
  getAdminRoleId,
  setAdminRoleId,
};
