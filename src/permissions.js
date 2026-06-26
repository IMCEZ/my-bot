const { PermissionFlagsBits } = require('discord.js');
const { getAdminRoleId } = require('./config-store');

function isDiscordAdmin(member) {
  return member.permissions.has(PermissionFlagsBits.Administrator);
}

function hasBotAdminAccess(member) {
  if (!member?.guild) {
    return false;
  }

  if (isDiscordAdmin(member)) {
    return true;
  }

  const adminRoleId = getAdminRoleId(member.guild.id);
  if (!adminRoleId) {
    return false;
  }

  return member.roles.cache.has(adminRoleId);
}

function canModerateMember(executor, target) {
  if (!executor?.guild || !target?.guild || executor.guild.id !== target.guild.id) {
    return { ok: false, reason: '只能在同一服务器内执行此操作。' };
  }

  if (target.id === executor.id) {
    return { ok: false, reason: '不能对自己执行此操作。' };
  }

  if (target.id === executor.guild.ownerId) {
    return { ok: false, reason: '不能对服务器拥有者执行此操作。' };
  }

  if (isDiscordAdmin(target) && !isDiscordAdmin(executor)) {
    return { ok: false, reason: '不能对 Discord 管理员执行此操作。' };
  }

  const adminRoleId = getAdminRoleId(executor.guild.id);
  if (adminRoleId && target.roles.cache.has(adminRoleId) && !isDiscordAdmin(executor)) {
    return { ok: false, reason: '不能对 Bot 授权身份组成员执行此操作。' };
  }

  if (executor.roles.highest.position <= target.roles.highest.position) {
    return { ok: false, reason: '你的身份组等级不够高，无法操作该成员。' };
  }

  const me = executor.guild.members.me;
  if (!me || me.roles.highest.position <= target.roles.highest.position) {
    return { ok: false, reason: 'Bot 的身份组等级不够高，无法操作该成员。' };
  }

  return { ok: true };
}

function canManageRole(executor, role) {
  if (!executor?.guild || !role) {
    return { ok: false, reason: '无效的身份组。' };
  }

  if (role.managed) {
    return { ok: false, reason: '不能管理由集成绑定的身份组。' };
  }

  if (role.id === executor.guild.id) {
    return { ok: false, reason: '不能管理 @everyone。' };
  }

  if (executor.roles.highest.position <= role.position && !isDiscordAdmin(executor)) {
    return { ok: false, reason: '你的身份组等级不够高，无法管理该身份组。' };
  }

  const me = executor.guild.members.me;
  if (!me || me.roles.highest.position <= role.position) {
    return { ok: false, reason: 'Bot 的身份组等级不够高，无法管理该身份组。' };
  }

  return { ok: true };
}

function buildAuditReason(interaction, reason) {
  const base = reason?.trim() || '无';
  return `${base} | 执行者: ${interaction.user.tag} (${interaction.user.id})`;
}

module.exports = {
  isDiscordAdmin,
  hasBotAdminAccess,
  canModerateMember,
  canManageRole,
  buildAuditReason,
};
