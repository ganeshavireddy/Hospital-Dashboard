const express = require("express")
const bcrypt = require("bcrypt")
const db = require("../db")

const router = express.Router()

router.post("/login", (req, res) => {
  const { username, password } = req.body

  db.get(
    "SELECT * FROM users WHERE username = ?",
    [username],
    (err, user) => {
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" })
      }

      const match = bcrypt.compareSync(password, user.password)
      if (!match) {
        return res.status(401).json({ message: "Invalid credentials" })
      }

      res.json({ message: "Login successful" })
    }
  )
})

module.exports = router
