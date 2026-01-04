import { useState } from "react"
import Sidebar from "./components/Sidebar"
import Patients from "./components/Patients"
import Appointments from "./components/Appointments"
import Doctors from "./components/Doctors"

export default function App() {
  const [page, setPage] = useState("patients")

  return (
    <div className="flex w-full min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Sidebar */}
      <Sidebar setPage={setPage} page={page} />

      {/* Main content */}
      <div className="flex-1 w-full p-6">
        {page === "patients" && <Patients />}
        {page === "appointments" && <Appointments />}
        {page === "doctors" && <Doctors />}
      </div>
    </div>
  )
}
