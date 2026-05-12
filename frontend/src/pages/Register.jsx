import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

function Register() {

  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)

  const navigate = useNavigate()

  const handleRegister = async () => {
    try {
      setLoading(true)

      await axios.post('http://localhost:5000/api/auth/register', {
        name,
        email,
        password
      })

      toast.success('Register successfully')
      navigate('/')

    } catch (err) {
      toast.error('Register error try again!!')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <div className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🔍</span>
          <span className="font-bold text-gray-900 text-lg">Fake News Detector</span>
        </div>
        <button
          onClick={() => navigate('/')}
          className="border border-gray-300 text-gray-700 px-5 py-2 rounded-xl hover:bg-gray-100 transition text-sm font-medium"
        >
          Login
        </button>
      </div>

      {/* Hero Section */}
      <div className="text-center mt-12 mb-8 px-4">
        <div className="inline-block bg-green-100 text-green-600 text-sm font-medium px-4 py-1 rounded-full mb-4">
          ✨ AI Powered News Verification Platform
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Join Fake News
        </h1>
        <h1 className="text-4xl font-bold text-green-500 mb-4">
          Detector Today
        </h1>
        <p className="text-gray-500 max-w-md mx-auto">
          Create your account and start verifying news with AI powered technology
        </p>
      </div>

      {/* Register Card */}
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md mx-auto">

        <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">
          Create Account
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700 mb-1 block">Name</label>
          <input
            type="text"
            placeholder="Enter name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-green-400 bg-gray-50"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
          <input
            type="email"
            placeholder="your@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-green-400 bg-gray-50"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="text-sm font-medium text-gray-700 mb-1 block">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-green-400 bg-gray-50"
          />
        </div>

        {/* Register Button */}
        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-black text-white rounded-xl p-3 font-semibold hover:bg-gray-800 disabled:bg-gray-400 transition"
        >
          {loading ? 'Register......' : 'Register'}
        </button>

        {/* Login Link */}
        <p className="text-center text-gray-500 mt-6 text-sm">
          Already account exist!?{' '}
          <span
            onClick={() => navigate('/')}
            className="text-green-500 font-semibold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </div>

      {/* 3 Feature Cards */}
      <div className="max-w-3xl mx-auto mt-10 grid grid-cols-3 gap-6 px-4 pb-10">

        <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-3">
            <span className="text-2xl">📰</span>
          </div>
          <p className="text-xs text-green-500 font-semibold mb-1">STEP 1</p>
          <h3 className="font-bold text-gray-800 mb-1">Paste news here</h3>
          <p className="text-gray-500 text-xs">paste any copy of news artical</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-3">
            <span className="text-2xl">🤖</span>
          </div>
          <p className="text-xs text-green-500 font-semibold mb-1">STEP 2</p>
          <h3 className="font-bold text-gray-800 mb-1">AI Analysis</h3>
          <p className="text-gray-500 text-xs">BERT model analyze the news</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-3">
            <span className="text-2xl">✅</span>
          </div>
          <p className="text-xs text-green-500 font-semibold mb-1">STEP 3</p>
          <h3 className="font-bold text-gray-800 mb-1">See Result</h3>
          <p className="text-gray-500 text-xs">REAL ya FAKE confidence with score</p>
        </div>

      </div>

    </div>
  )
}

export default Register