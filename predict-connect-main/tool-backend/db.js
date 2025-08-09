import Database from 'better-sqlite3';

// Create or open the database file
const db = new Database('tool-data.db');

// Create clients table if not exists
db.prepare(`
 CREATE TABLE IF NOT EXISTS clients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE,
  clientId TEXT UNIQUE,
  apiKey TEXT UNIQUE
)

`).run();

db.prepare(`
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    clientId TEXT,
    apiKey TEXT,
    eventType TEXT,
    timestamp INTEGER,
    properties TEXT
  )
`).run();


export default db;
