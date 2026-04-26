import Database from 'better-sqlite3';
import path from 'node:path';

type CreateGuildInput = {
  guildId: string;
  guildName: string;
  logsChannelId: string;
  joinedAt?: string;
};

export class GuildRepositoryImpl {
  private readonly db: Database.Database;

  constructor() {
    const dbPath = './infrastructure/storage/database.sqlite';
    this.db = new Database(dbPath);
  }

  create(guilds: CreateGuildInput): void {
    const stmt = this.db.prepare(`
      INSERT INTO guilds (guild_id, guild_name, logs_channel_id, joined_at)
      VALUES (?, ?, ?, ?)
    `);

    stmt.run(guilds.guildId, guilds.guildName, guilds.logsChannelId, guilds.joinedAt ?? null);
  }

  close(): void {
    this.db.close();
  }
}
