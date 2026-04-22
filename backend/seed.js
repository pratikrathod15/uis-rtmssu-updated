const db = require('./db')

// Create table
db.run(`
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    message TEXT
  )
`)

// Insert sample data
db.run(`
  INSERT INTO inquiries (name, email, message)
  VALUES 
  ('Pratik', 'pratik@gmail.com', 'I want course info'),
  ('Rahul', 'rahul@gmail.com', 'Tell me about admissions')
`)

console.log("Database seeded ✅")