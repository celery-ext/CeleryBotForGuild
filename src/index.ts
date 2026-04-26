import { GuildRepositoryImpl } from './infrastructure/repositories/GuildRepositoryImpl.js';

const guildRepository = new GuildRepositoryImpl();

guildRepository.create({
  guildId: '123456789012345678',
  guildName: 'Test Guild',
  logsChannelId: '987654321098765432',
  joinedAt: '2026-04-24 12:00:00',
});

guildRepository.close();

console.log('guilds table にデータを追加しました');
