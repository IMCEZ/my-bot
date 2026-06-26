# Discord 身份组管理员 Bot

将指定身份组授权为「Bot 管理员」：拥有该身份组的成员可使用踢人、封禁、清屏等管理员指令，无需 Discord 原生管理员权限。

## 功能

- `/admin-role` — Discord 原生管理员设置授权身份组
- `/settings` — 查看当前授权身份组
- 授权成员可用：`/kick` `/ban` `/unban` `/timeout` `/untimeout` `/purge` `/add-role` `/remove-role` `/channel-lock` `/channel-unlock` `/slowmode`
- 身份组等级校验：不能操作比自己等级高或同级的成员

## 快速开始

### 1. 创建 Discord 应用

1. 打开 [Discord Developer Portal](https://discord.com/developers/applications)
2. 新建 Application，在 **Bot** 页面创建 Bot 并复制 Token
3. 开启 **Privileged Gateway Intents** 中的 `SERVER MEMBERS INTENT`
4. 在 **OAuth2 > URL Generator** 勾选 `bot` 和 `applications.commands`，并勾选权限：
   - Kick Members、Ban Members、Moderate Members
   - Manage Roles、Manage Channels、Manage Messages
   - View Audit Log（推荐）

### 2. 安装与配置

```bash
npm install
cp .env.example .env
```

编辑 `.env`：

```env
DISCORD_TOKEN=你的BotToken
CLIENT_ID=你的ApplicationID
GUILD_ID=测试服务器ID
```

### 3. 注册指令并启动

开发阶段推荐仅注册到测试服务器（即时生效）：

```bash
npm run commands:guild
npm start
```

生产环境可全局注册：

```bash
npm run commands:global
```

### 4. 服务器内配置

1. 在 Discord 服务器设置中创建一个身份组（如「值班管理」）
2. **将 Bot 的身份组拖到该身份组之上**（否则无法踢人/封禁/改身份组）
3. 用 Discord 管理员账号执行：`/admin-role role:@值班管理`
4. 把该身份组授予信任的成员，他们即可使用管理员指令

## 权限说明

| 用户类型 | 可用指令 |
|---------|---------|
| Discord 管理员 | 全部，含 `/admin-role` |
| Bot 授权身份组 | 除 `/admin-role` 外的管理指令 |
| 普通成员 | `/ping`、`/settings` |
