import Database from 'better-sqlite3';

export class GuildRepositoryImpl {
  constructor(private readonly db: Database.Database) {}

  setGuildsData(guildId: string, guildName: string, logsChannelId: string): void {
    const stmt = this.db.prepare(`
      INSERT INTO guilds (
        guild_id, 
        guild_name,
        logs_channel_id,
        joined_at
      )
      VALUES (?, ?, ?,?)
      ON CONFLICT(guild_id) DO UPDATE SET 
          guild_name = excluded.guild_name, 
          logs_channel_id = excluded.logs_channel_id
    `);

    stmt.run(guildId, guildName, logsChannelId, new Date().toISOString());
  }

  setCommandsData(commandName: string, enable: boolean): void {
    const stmt = this.db.prepare(`
      INSERT INTO commands (command_name, enabled)
      VALUES (?, ?)
      ON CONFLICT(command_name) DO UPDATE SET 
          enabled = excluded.enabled
    `);
    stmt.run(commandName, enable);
  }

  setGuildSettingsData(guildId: string, commandName: string, enable: boolean): void {
    const stmt = this.db.prepare(`
      INSERT INTO guildSettings (guild_id, command_name,enabled)
      VALUES (?, ?, ?)
      ON CONFLICT(guild_id, command_name) DO UPDATE SET 
          enabled = excluded.enabled
    `);
    stmt.run(guildId, commandName, enable ? 1 : 0);
  }

  setGuilldAdminsData(GuildId: string, userID: string): void {
    const stmt = this.db.prepare(`
      INSERT INTO guildAdmins (guild_id, user_id)
      VALUES (?, ?)
      ON CONFLICT(guild_id, user_id) DO NOTHING
    `);
    stmt.run(GuildId, userID);
  }
}
