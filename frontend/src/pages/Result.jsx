import { useLocation, useNavigate } from 'react-router-dom'
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer,
  LineChart, Line
} from 'recharts'

function Result() {

  const location = useLocation()
  const navigate = useNavigate()

  const { result, confidence, newsText } = location.state

  // ───────────────────────────────
  // Charts ka data
  // ───────────────────────────────

  const pieData = [
    { name: 'Confidence', value: confidence },
    { name: 'Remaining',  value: 100 - confidence }
  ]

  const barData = [
    { name: 'FAKE Score', value: result === 'FAKE' ? confidence : 100 - confidence },
    { name: 'REAL Score', value: result === 'REAL' ? confidence : 100 - confidence }
  ]

  const lineData = [
    { name: '0%',    value: 0 },
    { name: '25%',   value: 25 },
    { name: '50%',   value: 50 },
    { name: '75%',   value: 75 },
    { name: 'Score', value: confidence }
  ]

  const FAKE_COLOR = '#ef4444'
  const REAL_COLOR = '#22c55e'
  const mainColor  = result === 'FAKE' ? FAKE_COLOR : REAL_COLOR

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <div className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🔍</span>
          <span className="font-bold text-gray-900 text-lg">Fake News Detector</span>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/home')}
            className="border border-gray-300 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-100 transition text-sm font-medium"
          >
            ← back
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition text-sm font-medium"
          >
            Dashboard
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-8 px-6 pb-10">

        {/* Top — 2 column layout */}
        <div className="grid grid-cols-2 gap-6 mb-6">

          {/* Left — Result Card green style */}
          <div className="bg-green-50 rounded-3xl p-8 flex flex-col justify-between">

            <div>
              <div className="inline-block bg-green-100 text-green-600 text-sm font-medium px-4 py-1 rounded-full mb-4">
                🤖 AI Analysis Complete
              </div>

              <div className="text-5xl mb-3">
                {result === 'FAKE' ? '❌' : '✅'}
              </div>

              <h1 className={`text-4xl font-bold mb-2 ${
                result === 'FAKE' ? 'text-red-600' : 'text-green-600'
              }`}>
                {result === 'FAKE' ? 'FAKE News' : 'REAL News'}
              </h1>

              <p className="text-gray-500 text-lg mb-4">
                Confidence: <span className="font-bold">{confidence}%</span>
              </p>

              {/* Confidence Bar */}
              <div className="bg-gray-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full transition-all"
                  style={{ width: `${confidence}%`, backgroundColor: mainColor }}
                />
              </div>
            </div>

            {/* News text */}
            <div className="mt-6 bg-white rounded-2xl p-4">
              <p className="text-xs text-gray-400 mb-1">Checked News:</p>
              <p className="text-gray-700 text-sm line-clamp-3">"{newsText}"</p>
            </div>

          </div>

          {/* Right — Pie Chart */}
          <div className="bg-green-50 rounded-3xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-2">
              Confidence Breakdown
            </h2>
            <p className="text-gray-600 text-sm mb-4">
              AI confident about result 
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  dataKey="value"
                >
                  <Cell fill={mainColor} />
                  <Cell fill="#f3f4f6" />
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* Bottom — 2 charts */}
        <div className="grid grid-cols-2 gap-6">

          {/* Bar Chart */}
          <div className="bg-green-50 rounded-3xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-2">
              FAKE vs REAL Score
            </h2>
            <p className="text-gray-600 text-sm mb-4">
               comparison of score
            </p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  <Cell fill={FAKE_COLOR} />
                  <Cell fill={REAL_COLOR} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Line Chart */}
          <div className="bg-green-50 rounded-3xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-2">
              Confidence Trend
            </h2>
            <p className="text-gray-600 text-sm mb-4">
              0 to {confidence}% score
            </p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={lineData}>
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={mainColor}
                  strokeWidth={3}
                  dot={{ fill: mainColor, r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Result