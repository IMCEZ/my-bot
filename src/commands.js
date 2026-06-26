const { PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('检查 Bot 是否在线')
    .setDMPermission(false),

  new SlashCommandBuilder()
    .setName('admin-role')
    .setDescription('设置可使用管理员指令的身份组，仅 Discord 原生管理员可用')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .setDMPermission(false)
    .addRoleOption((option) =>
      option.setName('role').setDescription('授权身份组').setRequired(true),
    ),

  new SlashCommandBuilder()
    .setName('settings')
    .setDescription('查看当前 Bot 授权身份组设置')
    .setDMPermission(false),

  new SlashCommandBuilder()
    .setName('kick')
    .setDescription('踢出服务器成员')
    .setDMPermission(false)
    .addUserOption((option) =>
      option.setName('member').setDescription('要踢出的成员').setRequired(true),
    )
    .addStringOption((option) =>
      option.setName('reason').setDescription('原因').setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName('ban')
    .setDescription('封禁用户')
    .setDMPermission(false)
    .addUserOption((option) =>
      option.setName('user').setDescription('要封禁的用户').setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('delete-days')
        .setDescription('同时删除最近几天消息，0 到 7')
        .setMinValue(0)
        .setMaxValue(7)
        .setRequired(false),
    )
    .addStringOption((option) =>
      option.setName('reason').setDescription('原因').setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName('unban')
    .setDescription('通过用户 ID 解除封禁')
    .setDMPermission(false)
    .addStringOption((option) =>
      option.setName('userid').setDescription('被封禁用户 ID').setRequired(true),
    )
    .addStringOption((option) =>
      option.setName('reason').setDescription('原因').setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('禁言成员')
    .setDMPermission(false)
    .addUserOption((option) =>
      option.setName('member').setDescription('要禁言的成员').setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('minutes')
        .setDescription('禁言分钟数，1 到 40320')
        .setMinValue(1)
        .setMaxValue(40320)
        .setRequired(true),
    )
    .addStringOption((option) =>
      option.setName('reason').setDescription('原因').setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName('untimeout')
    .setDescription('解除成员禁言')
    .setDMPermission(false)
    .addUserOption((option) =>
      option.setName('member').setDescription('要解除禁言的成员').setRequired(true),
    )
    .addStringOption((option) =>
      option.setName('reason').setDescription('原因').setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName('purge')
    .setDescription('批量清理当前频道消息')
    .setDMPermission(false)
    .addIntegerOption((option) =>
      option
        .setName('amount')
        .setDescription('删除数量，1 到 100')
        .setMinValue(1)
        .setMaxValue(100)
        .setRequired(true),
    )
    .addUserOption((option) =>
      option.setName('user').setDescription('只删除该用户的消息').setRequired(false),
    )
    .addStringOption((option) =>
      option.setName('reason').setDescription('原因').setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName('add-role')
    .setDescription('给成员添加身份组')
    .setDMPermission(false)
    .addUserOption((option) =>
      option.setName('member').setDescription('目标成员').setRequired(true),
    )
    .addRoleOption((option) =>
      option.setName('role').setDescription('要添加的身份组').setRequired(true),
    )
    .addStringOption((option) =>
      option.setName('reason').setDescription('原因').setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName('remove-role')
    .setDescription('移除成员身份组')
    .setDMPermission(false)
    .addUserOption((option) =>
      option.setName('member').setDescription('目标成员').setRequired(true),
    )
    .addRoleOption((option) =>
      option.setName('role').setDescription('要移除的身份组').setRequired(true),
    )
    .addStringOption((option) =>
      option.setName('reason').setDescription('原因').setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName('channel-lock')
    .setDescription('锁定当前频道，禁止 @everyone 发言')
    .setDMPermission(false)
    .addStringOption((option) =>
      option.setName('reason').setDescription('原因').setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName('channel-unlock')
    .setDescription('解除当前频道的 @everyone 发言锁定')
    .setDMPermission(false)
    .addStringOption((option) =>
      option.setName('reason').setDescription('原因').setRequired(false),
    ),

  new SlashCommandBuilder()
    .setName('slowmode')
    .setDescription('设置当前频道慢速模式')
    .setDMPermission(false)
    .addIntegerOption((option) =>
      option
        .setName('seconds')
        .setDescription('慢速秒数，0 表示关闭，最高 21600')
        .setMinValue(0)
        .setMaxValue(21600)
        .setRequired(true),
    )
    .addStringOption((option) =>
      option.setName('reason').setDescription('原因').setRequired(false),
    ),
];

module.exports = { commands };
