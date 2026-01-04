const express = require("express")
const router = express.Router()
const db = require("../db")

/* ---------------- GET ALL APPOINTMENTS ---------------- */
router.get("/", (req, res) => {
  db.all("SELECT * FROM appointments", [], (err, rows) => {
    if (err) {
      return res.status(500).json(err)
    }
    res.json(rows)
  })
})

/* ---------------- ADD APPOINTMENT ---------------- */
router.post("/", (req, res) => {
  const { patient_name, doctor_name, date } = req.body

  db.run(
    "INSERT INTO appointments (patient_name, doctor_name, date) VALUES (?, ?, ?)",
    [patient_name, doctor_name, date],
    function (err) {
      if (err) {
        return res.status(500).json(err)
      }

      // Mark doctor as busy
      db.run(
        "UPDATE doctors SET status='busy' WHERE name=?",
        [doctor_name]
      )

      res.json({ id: this.lastID })
    }
  )
})

/* ---------------- FREE DOCTORS (IMPORTANT FIX) ---------------- */
router.get("/free", (req, res) => {
  db.all(
    "SELECT * FROM doctors WHERE status='free'",
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json(err)
      }
      res.json(rows)
    }
  )
})


/* ---------------- CANCEL APPOINTMENT ---------------- */
router.delete("/:id", (req, res) => {
  const { id } = req.params

  // 1️⃣ Get doctor name from appointment
  db.get(
    "SELECT doctor_name FROM appointments WHERE id = ?",
    [id],
    (err, row) => {
      if (err) return res.status(500).json(err)
      if (!row) return res.status(404).json({ message: "Appointment not found" })

      const doctorName = row.doctor_name

      // 2️⃣ Delete appointment
      db.run(
        "DELETE FROM appointments WHERE id = ?",
        [id],
        (err) => {
          if (err) return res.status(500).json(err)

          // 3️⃣ Make doctor FREE again
          db.run(
            "UPDATE doctors SET status = 'free' WHERE name = ?",
            [doctorName],
            (err) => {
              if (err) return res.status(500).json(err)

              res.json({
                message: "Appointment cancelled and doctor freed"
              })
            }
          )
        }
      )
    }
  )
})


module.exports = router
