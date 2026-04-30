import { db } from '../infrastructure/database/DataBaseConnect.js';
import { GuildRepositoryImpl } from '../infrastructure/repositories/GuildRepositoryImpl.js';

const testrepo = new GuildRepositoryImpl(db);

testrepo.setGuildsData('123', 'test guild', '123');
