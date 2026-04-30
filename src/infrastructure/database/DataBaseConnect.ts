import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storageDir = path.resolve(__dirname, '../storage');
const dbPath = path.join(storageDir, 'database.sqlite');
const schemaPath = path.join(storageDir, 'db.sql');

export const db = new Database(dbPath);

const schema = fs.readFileSync(schemaPath, 'utf-8');
db.exec(schema);
