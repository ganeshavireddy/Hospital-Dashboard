const express = require("express")
const router = express.Router()
const db = require("../db")

router.get("/", (req, res) => {
  db.all("SELECT * FROM patients", [], (err, rows) => {
    res.json(rows)
  })
})

router.post("/", (req, res) => {
  const { name, age, gender } = req.body
  db.run(
    "INSERT INTO patients (name, age, gender) VALUES (?, ?, ?)",
    [name, age, gender],
    () => res.json({ message: "Patient added" })
  )
})

module.exports = router

