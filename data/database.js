const path = require('path')
const Database = require('better-sqlite3')

const db = new Database(path.join(__dirname, 'chat.db'))

db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        room TEXT NOT NULL,
        name TEXT NOT NULL,
        text TEXT NOT NULL,
        created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS rooms (
        name TEXT PRIMARY KEY COLLATE NOCASE
    );
    INSERT OR IGNORE INTO rooms (name) VALUES ('General'), ('Study'), ('Random');
`)

function saveMessage(room, name, text) {
    const time = new Date().toISOString()

    const query = db.prepare('INSERT INTO messages (room, name, text, created_at) VALUES (?, ?, ?, ?)')
    const result = query.run(room, name, text, time)

    return { id: result.lastInsertRowid, name: name, text: text, time: time }
}

function getRecentMessages(room) {
    const query = db.prepare('SELECT id, name, text, created_at AS time FROM messages WHERE room = ? ORDER BY id DESC LIMIT 50')

    return query.all(room).reverse()
}

function messageExists(id, room) {
    const row = db.prepare('SELECT id FROM messages WHERE id = ? AND room = ?').get(id, room)

    if (row) {
        return true
    }
    return false
}

function getRooms() {
    const rows = db.prepare('SELECT name FROM rooms').all()

    return rows.map((row) => row.name)
}

function addRoom(name) {
    const query = db.prepare('INSERT OR IGNORE INTO rooms (name) VALUES (?)')
    const result = query.run(name)

    return result.changes === 1
}

module.exports = { saveMessage, getRecentMessages, getRooms, addRoom, messageExists }