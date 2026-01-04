const express = require("express")
const router = express.Router()
const db = require("../db")

// 1. GET ALL DOCTORS
router.get("/", (req, res) => {
  db.all("SELECT * FROM doctors", [], (err, rows) => {
    if (err) return res.status(500).json(err)
    res.json(rows)
  })
})

// 2. ADD NEW DOCTOR
router.post("/", (req, res) => {
  const { name, specialization } = req.body
  // Default status is 'free' when created
  db.run(
    "INSERT INTO doctors (name, specialization, status) VALUES (?, ?, 'free')",
    [name, specialization],
    function (err) {
      if (err) return res.status(500).json(err)
      res.json({ id: this.lastID, status: 'free' })
    }
  )
})

// 3. DELETE DOCTOR (This is what you need for the button to work)
router.delete("/:id", (req, res) => {
  const { id } = req.params
  
  db.run("DELETE FROM doctors WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json(err)
    res.json({ message: "Doctor deleted successfully" })
  })
})

// 4. UPDATE STATUS (Optional: If you are using the status toggle)
router.put("/:id/status", (req, res) => {
  const { id } = req.params
  const { status } = req.body
  
  db.run(
    "UPDATE doctors SET status = ? WHERE id = ?",
    [status, id],
    function (err) {
      if (err) return res.status(500).json(err)
      res.json({ message: "Status updated" })
    }
  )
})

module.exports = router