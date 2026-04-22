const express = require('express')
const cors = require('cors')
const db = require('./db')

const app = express()

app.use(cors())
app.use(express.json())

// ✅ ADD THIS HERE (VERY IMPORTANT)
db.run(`
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    message TEXT
  )
`)

/* =========================
   GET → Fetch Inquiries
========================= */
app.get('/api/inquiries', (req, res) => {
  db.all('SELECT * FROM inquiries', [], (err, rows) => {
    if (err) {
      return res.status(500).json(err.message)
    }
    res.json(rows)
  })
})

/* =========================
   POST → Save Inquiry
========================= */
app.post('/api/inquiry', (req, res) => {
  const { name, email, message } = req.body

  db.run(
    'INSERT INTO inquiries (name, email, message) VALUES (?, ?, ?)',
    [name, email, message],
    function (err) {
      if (err) {
        return res.status(500).json(err.message)
      }
      res.json({ message: "Saved successfully", id: this.lastID })
    }
  )
})

app.listen(5000, () => {
  console.log('Server running on port 5000')
})