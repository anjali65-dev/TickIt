
// connect to SQLite, db connection
const Database = require("better-sqlite3");

//create database tickit.db
const db = new Database("./database/tickit.db");
console.log("Connected to TickIt SQLite database");

//create table todos
db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER DEFAULT 0
  )
`);
        console.log("Todos table is created successfully");

//exporting db 
module.exports = db;