const Database = require('better-sqlite3')
const path = require('path')
const fs = require('fs')

const dbPath = path.join(__dirname, '..', 'repurpose.db')
const db = new Database(dbPath)

db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

// Run migrations
const migrationsDir = path.join(__dirname, '..', 'database', 'migrations')
const migrationFiles = fs.readdirSync(migrationsDir).sort()

for (const file of migrationFiles) {
  if (file.endsWith('.sql')) {
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf-8')
    db.exec(sql)
    console.log(`[DB] Migration appliquée : ${file}`)
  }
}

module.exports = db
