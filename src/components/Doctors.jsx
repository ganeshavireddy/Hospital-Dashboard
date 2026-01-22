import { useEffect, useState } from "react"
import axios from "axios"
import { Stethoscope, Plus, Trash2, RefreshCw } from "lucide-react"

export default function Doctors() {
  const [doctors, setDoctors] = useState([])
  // Form State
  const [newDoctor, setNewDoctor] = useState({ name: "", specialization: "" })

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/doctors")
      setDoctors(res.data)
    } catch (err) {
      console.error("Error fetching doctors:", err)
    }
  }

  useEffect(() => {
    fetchDoctors()
  }, [])

  // --- DELETE FUNCTION (No Alert) ---
  const handleDelete = async (id) => {
    try {
      // 1. Send delete request
      await axios.delete(`http://localhost:5000/doctors/${id}`)
      // 2. Refresh list immediately
      fetchDoctors()
    } catch (err) {
      console.error("Error deleting doctor:", err)
      alert("Failed to delete. Check console for details.")
    }
  }

  // --- ADD DOCTOR FUNCTION ---
  const handleAddDoctor = async (e) => {
    e.preventDefault()
    if (!newDoctor.name || !newDoctor.specialization) return

    try {
      await axios.post("http://localhost:5000/doctors", newDoctor)
      setNewDoctor({ name: "", specialization: "" }) // Reset form
      fetchDoctors()
    } catch (err) {
      console.error("Error adding doctor:", err)
    }
  }

  // --- TOGGLE STATUS FUNCTION ---
  const toggleStatus = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "free" ? "busy" : "free"
      await axios.put(`http://localhost:5000/doctors/${id}/status`, { status: newStatus })
      fetchDoctors()
    } catch (err) {
      console.error("Error updating status:", err)
    }
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-black">
        <Stethoscope className="text-blue-600" /> Doctors List
      </h2>

      {/* ADD FORM */}
      {/* ADD DOCTOR FORM */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-8">
        <form onSubmit={handleAddDoctor} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              // Added bg-white and text-black below
              className="w-full border border-gray-300 p-2 rounded-lg bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={newDoctor.name}
              onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
              placeholder="Dr. Name"
            />
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
            <input
              type="text"
              // Added bg-white and text-black below
              className="w-full border border-gray-300 p-2 rounded-lg bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={newDoctor.specialization}
              onChange={(e) => setNewDoctor({ ...newDoctor, specialization: e.target.value })}
              placeholder="Specialization"
            />
          </div>

          <button 
            type="submit" 
            className="bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition font-medium"
          >
            <Plus size={18} /> Add
          </button>
        </form>
      </div>

      {/* DOCTORS GRID */}
      <div className="grid md:grid-cols-3 gap-6">
        {doctors.map((d) => (
          <div key={d.id} className="relative bg-white p-5 rounded-xl shadow border border-gray-200 text-black">
            
            {/* DELETE BUTTON (Direct Delete) */}
            <button
              onClick={() => handleDelete(d.id)}
              className="absolute top-4 right-4 p-2 text-red-500 bg-red-50 hover:bg-red-100 hover:text-red-700 rounded-full transition"
              title="Delete Doctor"
            >
              <Trash2 size={18} />
            </button>
            <div className="pr-8">
              <h3 className="font-bold text-lg">{d.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{d.specialization}</p>
              
              <span className={`inline-block px-2 py-1 text-xs font-bold rounded uppercase ${
                d.status === "free" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
              }`}>
                {d.status}
              </span>
            </div>

            <button
  onClick={() => toggleStatus(d.id, d.status)}
  className="mt-4 w-full py-2 bg-white text-black border border-gray-300 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition shadow-sm font-medium"
>
  <RefreshCw size={14} /> Change Status
</button>
          </div>
        ))}
      </div>
    </div>
  )
}