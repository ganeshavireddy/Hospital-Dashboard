import { Users, Calendar, Stethoscope } from "lucide-react"; // Make sure to install: npm install lucide-react

export default function Sidebar({ setPage, page }) {
  const linkStyle = (current) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition font-medium ${
      page === current
        ? "bg-blue-600 text-white shadow-md"   // Active State (Blue background, White text)
        : "text-gray-700 hover:bg-blue-50 hover:text-blue-600" // Inactive State (Dark text)
    }`;

  return (
    <div className="w-64 bg-white shadow-xl min-h-screen p-4 border-r border-gray-200">
      
      {/* 1. FORCED COLOR HERE: text-blue-800 */}
      <h1 className="text-2xl font-extrabold mb-10 text-black flex items-center gap-2 px-2">
        🏥 Hospital
      </h1>

      <div className="space-y-3">
        <div
          className={linkStyle("patients")}
          onClick={() => setPage("patients")}
        >
          <Users size={20} /> Patients
        </div>

        <div
          className={linkStyle("appointments")}
          onClick={() => setPage("appointments")}
        >
          <Calendar size={20} /> Appointments
        </div>

        <div
          className={linkStyle("doctors")}
          onClick={() => setPage("doctors")}
        >
          <Stethoscope size={20} /> Doctors
        </div>
      </div>
    </div>
  );
}