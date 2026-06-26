const config = require('../config');

// 存储各服务器的授权身份组设置
const guildSettings = new Map();

async function getAdminRole(guildId) {
  return guildSettings.get(guildId);
}

async function setAdminRole(guildId, roleId) {
  guildSettings.set(guildId, roleId);
}

async function hasAdminRole(member) {
  if (!member) return false;
  
  const guildId = member.guild.id;
  const adminRoleId = await getAdminRole(guildId);

  if (!adminRoleId) {
    return member.permissions.has('Administrator');
  }

  return member.roles.cache.has(adminRoleId) || member.permissions.has('Administrator');
}

async function canManageUser(executor, target) {
  if (!executor || !target) return false;

  if (executor.id === target.id) {
    return false;
  }

  if (executor.permissions.has('Administrator')) {
    return true;
  }

  const hasAdmin = await hasAdminRole(executor);
  if (!hasAdmin) return false;

  return executor.roles.highest.comparePositionTo(target.roles.highest) > 0;
}

module.exports = {
  getAdminRole,
  setAdminRole,
  hasAdminRole,
  canManageUser,
};
