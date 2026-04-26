import Database from 'better-sqlite3';

const dbPath = '../storage/database.sqlite';
const db = new Database(dbPath);
const stmt = db.prepare(`
      INSERT INTO guilds (
        guild_id, 
        guild_name,
        logs_channel_id, 
        joined_at
      )
      VALUES (?, ?, ?, ?)
    `);
stmt.run('13', 'test guild', '213', new Date().toISOString());
db.close();
