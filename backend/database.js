const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./expense-tracker.db", (err) => {
  if (err) {
    console.error("Database connection failed:", err.message);
  } else {
    console.log("SQLite database connected.");
  }
});

db.serialize(() => {

  db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  )
`);
  // Categories Table
  db.run(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      type TEXT NOT NULL
    )
  `);

  // Transactions Table
db.run(`
  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER NOT NULL,
    amount REAL NOT NULL,
    categoryId INTEGER NOT NULL,
    notes TEXT,
    transactionDate TEXT NOT NULL,
    FOREIGN KEY(categoryId)
    REFERENCES categories(id),
    FOREIGN KEY(userId)
    REFERENCES users(id)
  )
`);

  // Seed Categories
  db.get(
    "SELECT COUNT(*) as count FROM categories",
    (err, row) => {
      if (row.count === 0) {
        const categories = [
          ["Salary", "Income"],
          ["Freelance", "Income"],
          ["Bonus", "Income"],
          ["Other Income", "Income"],

          ["Food", "Expense"],
          ["Travel", "Expense"],
          ["Shopping", "Expense"],
          ["Rent", "Expense"],
          ["Bills", "Expense"],
          ["Entertainment", "Expense"]
        ];

        categories.forEach((category) => {
          db.run(
            "INSERT INTO categories(name,type) VALUES (?,?)",
            category
          );
        });

        console.log("Default categories inserted.");
      }
    }
  );
});

module.exports = db;