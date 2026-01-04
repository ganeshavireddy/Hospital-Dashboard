import { useEffect, useState } from "react"
import axios from "axios"
import { UserPlus, User } from "lucide-react"
import DashboardCards from "./DashboardCards"

export default function Patients() {
  const [patients, setPatients] = useState([])
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [gender, setGender] = useState("")

  const fetchPatients = async () => {
    try {
      const res = await axios.get("http://localhost:5000/patients")
      setPatients(res.data)
    } catch (err) {
      console.error("Error fetching patients", err)
    }
  }

  const addPatient = async () => {
    if (!name || !age || !gender) {
      alert("Fill all fields")
      return
    }

    try {
      await axios.post("http://localhost:5000/patients", { name, age, gender })
      setName("")
      setAge("")
      setGender("")
      fetchPatients()
    } catch (err) {
      console.error("Error adding patient", err)
    }
  }

  useEffect(() => {
    fetchPatients()
  }, [])

  return (
    <div className="w-full min-h-screen p-6 bg-gray-100 space-y-8">

      {/* Dashboard Cards */}
      <DashboardCards patients={patients} />

      {/* Add Patient */}
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center gap-2 mb-4">
          <UserPlus className="text-blue-600" />
          <h2 className="text-lg font-semibold text-black">Add Patient</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Patient Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-black bg-white"
          />

          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-black bg-white"
          />

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-black bg-white"
          >
            <option value="">Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <button
            onClick={addPatient}
            disabled={!name || !age || !gender}
            className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add Patient
          </button>
        </div>
      </div>

      {/* Patients List */}
      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-black">
          <User className="text-orange-500" />
          Patients List
        </h2>

        {patients.length === 0 ? (
          <p className="text-gray-700">No patients added yet</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {patients.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition"
              >
                <h3 className="text-lg font-bold capitalize mb-2 text-black">
                  {p.name}
                </h3>

                <div className="text-gray-800 text-sm space-y-1">
                  <p>
                    <span className="font-medium">Age:</span> {p.age}
                  </p>
                  <p>
                    <span className="font-medium">Gender:</span> {p.gender}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
