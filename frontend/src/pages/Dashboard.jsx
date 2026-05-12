import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

function Dashboard() {

  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()
  const token    = localStorage.getItem('token')
  const userId   = localStorage.getItem('userId')
  const user     = JSON.parse(localStorage.getItem('user'))

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/history/${userId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setHistory(response.data.history)
      setLoading(false)
    } catch (err) {
      toast.error('History nahi mili!')
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/history/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      toast.success('Delete ho gaya!')
      setHistory(history.filter(item => item._id !== id))
    } catch (err) {
      toast.error('Delete nahi hua!')
    }
  }

  const handleLogout = () => {
    localStorage.clear()
    toast.success('Logout successfully!!')
    navigate('/')
  }

  // Stats
  const totalChecks = history.length
  const fakeCount   = history.filter(item => item.result === 'FAKE').length
  const realCount   = history.filter(item => item.result === 'REAL').length

  // Pie chart data
  const pieData = [
    { name: 'FAKE', value: fakeCount },
    { name: 'REAL', value: realCount }
  ]

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <div className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🔍</span>
          <span className="font-bold text-gray-900 text-lg">Fake News Detector</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-sm">Hello, {user?.name} 👋</span>
          <button
            onClick={() => navigate('/home')}
            className="border border-gray-300 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-100 transition text-sm"
          >
            Check News
          </button>
          <button
            onClick={handleLogout}
            className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition text-sm"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-8 px-6 pb-10">

        {/* Title */}
        <div className="mb-6">
          <div className="inline-block bg-green-100 text-green-600 text-sm font-medium px-4 py-1 rounded-full mb-3">
            📊 Analytics Dashboard
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Your news check history and stats</p>
        </div>

        {/* Top — Stats + Pie Chart */}
        <div className="grid grid-cols-2 gap-6 mb-6">

          {/* Left — Stats */}
          <div className="bg-green-50 rounded-3xl p-8 flex flex-col justify-between">

            <h2 className="text-lg font-bold text-gray-800 mb-6">Overview</h2>

            {/* Total */}
            <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm mb-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
                📰
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">{totalChecks}</p>
                <p className="text-gray-500 text-sm">Total Checks</p>
              </div>
            </div>

            {/* Fake */}
            <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm mb-3">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-2xl">
                ❌
              </div>
              <div>
                <p className="text-3xl font-bold text-red-500">{fakeCount}</p>
                <p className="text-gray-500 text-sm">Fake News</p>
              </div>
            </div>

            {/* Real */}
            <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
                ✅
              </div>
              <div>
                <p className="text-3xl font-bold text-green-500">{realCount}</p>
                <p className="text-gray-500 text-sm">Real News</p>
              </div>
            </div>

          </div>

          {/* Right — Pie Chart */}
          <div className="bg-green-50 rounded-3xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-2">Fake vs Real</h2>
            <p className="text-gray-400 text-sm mb-2">Your checks ratio</p>
            {totalChecks > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    dataKey="value"
                  >
                    <Cell fill="#ef4444" />
                    <Cell fill="#22c55e" />
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-gray-400 mt-16">
                No data available!
              </p>
            )}
          </div>

        </div>

        {/* History List */}
        
        <div className="bg-green-50 rounded-3xl p-6">

          <h2 className="text-lg font-bold text-gray-800 mb-4">History</h2>

          {loading && (
            <p className="text-center text-gray-500 py-8">Loading...</p>
          )}

          {!loading && history.length === 0 && (
            <p className="text-center text-gray-400 py-8">
              No check news available!
            </p>
          )}

          <div className="flex flex-col gap-3">
            {history.map((item) => (
              <div
                key={item._id}
                className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition"
              >

                {/* News Text */}
                <div className="flex-1 mr-4">
                  <p className="text-gray-800 text-sm font-medium line-clamp-1">
                    {item.newsText}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Result Badge */}
                <div className={`px-3 py-1 rounded-full text-xs font-semibold mr-4 ${
                  item.result === 'FAKE'
                    ? 'bg-red-100 text-red-600'
                    : 'bg-green-100 text-green-600'
                }`}>
                  {item.result === 'FAKE' ? '❌ FAKE' : '✅ REAL'}
                </div>

                {/* Confidence */}
                <div className="text-gray-500 text-sm font-medium mr-4">
                  {item.confidence}%
                </div>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(item._id)}
                  className="text-red-400 hover:text-red-600 transition"
                >
                  🗑️
                </button>

              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Dashboard