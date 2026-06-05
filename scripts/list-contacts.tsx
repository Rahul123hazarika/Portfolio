const Database = require("better-sqlite3");
const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, '..', 'data', 'contacts.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
const db = new Database(dbPath);
// Ensure table exists (safety if DB wasn't initialized yet)
db.exec(`
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log(db.prepare("SELECT * FROM contacts ORDER BY created_at DESC").all());