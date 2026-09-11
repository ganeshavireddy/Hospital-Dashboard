import { useState, useEffect } from "react"
import api from "../api"
import { CalendarPlus, CalendarCheck } from "lucide-react"

export default function Appointments() {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [patientName, setPatientName] = useState("")
  const [doctorName, setDoctorName] = useState("")
  const [date, setDate] = useState("")

  /* ---------------- FETCH DATA ---------------- */

  const fetchAppointments = async () => {
    try {
      const res = await api.get("/appointments")
      setAppointments(res.data)
    } catch (err) {
      console.error("Error fetching appointments:", err)
    }
  }

  const fetchPatients = async () => {
    try {
      const res = await api.get("/patients")
      setPatients(res.data)
    } catch (err) {
      console.error("Error fetching patients:", err)
    }
  }

  const fetchDoctors = async () => {
    try {
      // Calls the /appointments/free route we fixed earlier
      const res = await api.get("/appointments/free")
      setDoctors(res.data)
    } catch (err) {
      console.error("Error fetching free doctors:", err)
    }
  }

  /* ---------------- ADD APPOINTMENT ---------------- */

  const addAppointment = async () => {
    if (!patientName || !doctorName || !date) {
      alert("All fields required")
      return
    }

    try {
      await api.post("/appointments", {
        patient_name: patientName,
        doctor_name: doctorName,
        date,
      })

      setPatientName("")
      setDoctorName("")
      setDate("")
      fetchAppointments()
      fetchDoctors()
    } catch (err) {
      console.error("Error adding appointment:", err)
    }
  }

  /* ---------------- CANCEL APPOINTMENT ---------------- */

  const cancelAppointment = async (id) => {
    try {
      await api.delete(`/appointments/${id}`)
      fetchAppointments()
      fetchDoctors()
    } catch (err) {
      console.error("Error canceling appointment:", err)
    }
  }

  useEffect(() => {
    fetchAppointments()
    fetchPatients()
    fetchDoctors()
  }, [])

  return (
    <div className="space-y-8">
      {/* ---------------- SCHEDULE APPOINTMENT ---------------- */}
      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex items-center gap-2 mb-4">
          <CalendarPlus className="text-blue-600" />
          <h2 className="text-lg font-semibold text-black bg-white">
            Schedule Appointment
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <select
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-black bg-white"
          >
            <option value="">Select Patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-black bg-white"
          >
            <option value="">Select Doctor (Free)</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name} ({d.specialization})
              </option>
            ))}
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-black bg-white"
          />

          <button
            onClick={addAppointment}
            className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
          >
            Schedule
          </button>
        </div>
      </div>

      {/* ---------------- APPOINTMENTS LIST ---------------- */}
      <div>
        <h2 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
          <CalendarCheck className="text-purple-500" />
          Appointments
        </h2>

        {appointments.length === 0 ? (
          <p className="text-gray-600">No appointments yet</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {appointments.map((a) => (
              <div
                key={a.id}
                className="bg-white p-4 rounded shadow flex flex-col gap-2"
              >
                <p className="text-black">
                  <b>Patient:</b> {a.patient_name}
                </p>
                <p className="text-black">
                  <b>Doctor:</b> {a.doctor_name}
                </p>
                <p className="text-black">
                  <b>Date:</b> {a.date}
                </p>

                <button
                  onClick={() => cancelAppointment(a.id)}
                  className="mt-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Cancel Appointment
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}