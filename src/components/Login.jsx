import { useState } from "react"
import axios from "axios"

export default function Login({ setLoggedIn }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = async () => {
    try {
      await axios.post("http://localhost:5000/auth/login", {
        username,
        password
      })
      setLoggedIn(true)
    } catch {
      setError("Invalid username or password")
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4 text-center">
          Admin Login
        </h2>

        <input
          className="w-full mb-2"
          placeholder="Username"
          onChange={e => setUsername(e.target.value)}
        />
        <input
          className="w-full mb-2"
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white w-full py-2 mt-2"
        >
          Login
        </button>
      </div>
    </div>
  )
}
