const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');

async function run() {
  const db = await open({ filename: './database.sqlite', driver: sqlite3.Database });
  
  try {
    await db.exec("ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user'");
    console.log("Successfully added 'role' column to users table.");
  } catch (e) {
    console.log("Column 'role' might already exist: ", e.message);
  }
  
  const user = await db.get("SELECT * FROM users WHERE name LIKE '%Faizullah Sayyed%'");
  if (user) {
    console.log(`Found Faizullah Sayyed. Current role: ${user.role || 'none'}. Updating to 'admin'...`);
    const res = await db.run("UPDATE users SET role = 'admin' WHERE id = ?", [user.id]);
    console.log("Updated successfully.");
  } else {
    console.log("User Faizullah Sayyed not found in the database. Please make sure he is registered.");
  }
}
run();
