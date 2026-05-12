import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

function Home() {
  const [mode,      setMode]      = useState('text')
  const [urlInput,  setUrlInput]  = useState('')
  const [newsText,  setNewsText]  = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [loading,   setLoading]   = useState(false)

  const navigate = useNavigate()
  const token    = localStorage.getItem('token')
  const userId   = localStorage.getItem('userId')
  const user     = JSON.parse(localStorage.getItem('user'))

  const handleDetect = async () => {
    try {

      if (mode === 'text' && !newsText) {
        toast.error('First paste news!')
        return
      }
      if (mode === 'url' && !urlInput) {
        toast.error('First paste URL!')
        return
      }
      if (mode === 'image' && !imageFile) {
        toast.error('First Select image!')
        return
      }

      setLoading(true)

      let response

      if (mode === 'text') {
        response = await axios.post(
          'http://localhost:5000/api/detect',
          { text: newsText, userId },
          { headers: { Authorization: `Bearer ${token}` } }
        )
      } else if (mode === 'url') {
        response = await axios.post(
          'http://localhost:5000/api/detect-url',
          { url: urlInput, userId },
          { headers: { Authorization: `Bearer ${token}` } }
        )
      } else {
        // Image mode — FormData use karo
        const formData = new FormData()
        formData.append('image', imageFile)
        formData.append('userId', userId)

        response = await axios.post(
          'http://localhost:5000/api/detect-image',
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        )
      }

      toast.success('Analysis complete!')
      setLoading(false)

      navigate('/result', {
        state: {
          result:     response.data.result,
          confidence: response.data.confidence,
          newsText:   mode === 'text' ? newsText : response.data.newsText
        }
      })

    } catch (err) {
      toast.error('Somethings went wrong — try again!')
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.clear()
    toast.success('Logout Successfully!')
    navigate('/')
  }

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
            onClick={() => navigate('/dashboard')}
            className="border border-gray-300 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-100 transition text-sm"
          >
            Dashboard
          </button>
          <button
            onClick={handleLogout}
            className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition text-sm"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto mt-10 px-6 grid grid-cols-2 gap-8">

        {/* Left Side */}
        <div className="bg-green-50 rounded-3xl p-10 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              Check Your News with <span className="text-green-500">AI Intelligence</span>
            </h1>
            <p className="text-gray-500 mb-8">
              Paste any news article and our BERT model will instantly detect if it is real or fake with confidence score
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl">📰</div>
                <span className="font-medium text-gray-800">Paste News Article</span>
              </div>
              <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl">🤖</div>
                <span className="font-medium text-gray-800">AI BERT Analysis</span>
              </div>
              <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl">📷</div>
                <span className="font-medium text-gray-800">Newspaper Image Upload</span>
              </div>
              <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl">📊</div>
                <span className="font-medium text-gray-800">View History & Stats</span>
              </div>
            </div>
          </div>

          <div className="flex gap-6 mt-8">
            <div>
              <p className="text-2xl font-bold text-gray-900">44K+</p>
              <p className="text-gray-500 text-sm">News Trained</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">95%+</p>
              <p className="text-gray-500 text-sm">Accuracy</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">BERT</p>
              <p className="text-gray-500 text-sm">AI Model</p>
            </div>
          </div>
        </div>

        {/* Right Side — Form */}
        <div className="bg-white rounded-3xl shadow-sm p-8">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            News Analysis
          </h2>

          {/* Mode Toggle — 3 buttons */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setMode('text')}
              className={`flex-1 py-2 rounded-xl font-medium text-sm transition ${
                mode === 'text'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              📝 Text
            </button>
            <button
              onClick={() => setMode('url')}
              className={`flex-1 py-2 rounded-xl font-medium text-sm transition ${
                mode === 'url'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              🌐 URL
            </button>
            <button
              onClick={() => setMode('image')}
              className={`flex-1 py-2 rounded-xl font-medium text-sm transition ${
                mode === 'image'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              📷 Image
            </button>
          </div>

          {/* Text Input */}
          {mode === 'text' && (
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                News Article Text
              </label>
              <textarea
                placeholder="Paste News here..."
                value={newsText}
                onChange={(e) => setNewsText(e.target.value)}
                className="w-full border border-gray-200 rounded-xl p-3 h-36 focus:outline-none focus:border-green-400 bg-gray-50 resize-none"
              />
            </div>
          )}

          {/* URL Input */}
          {mode === 'url' && (
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                News Article URL
              </label>
              <input
                type="url"
                placeholder="https://www.bbc.com/news/..."
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-green-400 bg-gray-50"
              />
              <p className="text-gray-400 text-xs mt-2">
                💡 Paste URL of any news website
              </p>
            </div>
          )}

          {/* Image Input */}
          {mode === 'image' && (
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Newspaper Image
              </label>

              {/* Image Upload Box */}
              <div
                className="w-full border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-green-400 transition"
                onClick={() => document.getElementById('imageInput').click()}
              >
                {imageFile ? (
                  <div>
                    {/* Preview */}
                    <img
                      src={URL.createObjectURL(imageFile)}
                      alt="Selected"
                      className="max-h-32 mx-auto rounded-lg mb-2 object-contain"
                    />
                    <p className="text-green-500 text-sm font-medium">
                      ✅ {imageFile.name}
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      Click for change!
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-4xl mb-2">📷</p>
                    <p className="text-gray-600 font-medium">upload image</p>
                    <p className="text-gray-400 text-xs mt-1">
                      JPG, PNG — Newspaper cutting or screenshot
                    </p>
                  </div>
                )}
              </div>

              {/* Hidden file input */}
              <input
                id="imageInput"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setImageFile(e.target.files[0])}
              />
            </div>
          )}

          {/* Check Button */}
          <button
            onClick={handleDetect}
            disabled={loading}
            className="w-full bg-green-500 text-white rounded-xl p-3 font-semibold hover:bg-green-600 disabled:bg-gray-400 transition mt-2"
          >
            {loading ? '🔄 Analyzing...' : '🔍 Click to check'}
          </button>

        </div>
      </div>
    </div>
  )
}

export default Home