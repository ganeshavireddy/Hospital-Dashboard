const express = require("express")
const app = express()
const cors = require("cors")
const db = require("./db")   // ✅ ADD THIS LINE


app.use(cors())
app.use(express.json())

const patientRoutes = require("./routes/patients")
const appointmentRoutes = require("./routes/appointments")
const doctorsRoutes = require("./routes/doctors")

app.use("/patients", patientRoutes)
app.use("/appointments", appointmentRoutes)
app.use("/doctors", doctorsRoutes)
app.get("/dashboard-stats", (req, res) => {
  const stats = {}

  db.get("SELECT COUNT(*) as count FROM doctors", [], (err, row) => {
    stats.totalDoctors = row.count

    db.get(
      "SELECT COUNT(*) as count FROM doctors WHERE status = 'free'",
      [],
      (err, row) => {
        stats.freeDoctors = row.count

        db.get("SELECT COUNT(*) as count FROM patients", [], (err, row) => {
          stats.totalPatients = row.count

          db.get(
            "SELECT COUNT(*) as count FROM appointments",
            [],
            (err, row) => {
              stats.totalAppointments = row.count
              res.json(stats)
            }
          )
        })
      }
    )
  })
})

db.all(
  "SELECT name FROM sqlite_master WHERE type='table'",
  [],
  (err, rows) => {
    if (err) {
      console.error("❌ Error reading tables:", err)
    } else {
      console.log("📦 Tables in database:", rows)
    }
  }
)


app.listen(5000, () => {
  console.log("Server running on port 5000")



 
 

})
