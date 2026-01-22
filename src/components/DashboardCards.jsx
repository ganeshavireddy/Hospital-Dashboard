import { useEffect, useState } from "react"
import { Users, UserCheck, UserX, Calendar } from "lucide-react"
import axios from "axios"

export default function DashboardCards() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    freeDoctors: 0,
    totalAppointments: 0,
  })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5000/dashboard-stats")
        setStats(res.data)
      } catch (err) {
        console.error(err)
      }
    }
    fetchStats()
  }, [])

  const cardData = [
    {
      title: "Total Patients",
      value: stats.totalPatients,
      icon: <Users className="text-blue-500 w-6 h-6" />,
      bg: "bg-blue-100",
    },
    {
      title: "Total Doctors",
      value: stats.totalDoctors,
      icon: <UserCheck className="text-green-500 w-6 h-6" />,
      bg: "bg-green-100",
    },
    {
      title: "Free Doctors",
      value: stats.freeDoctors,
      icon: <UserX className="text-orange-500 w-6 h-6" />,
      bg: "bg-orange-100",
    },
    {
      title: "Appointments",
      value: stats.totalAppointments,
      icon: <Calendar className="text-purple-500 w-6 h-6" />,
      bg: "bg-purple-100",
    },
  ]

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cardData.map((card, idx) => (
        <div key={idx} className={`p-6 rounded-xl shadow flex items-center gap-4 ${card.bg}`}>
          {card.icon}
          <div>
            <p className="text-gray-700 font-semibold">{card.title}</p>
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
