# 🔍 Fake News Detection System

AI-powered fake news detection using BERT and MERN Stack.

## 🚀 Features

- 📝 Text paste karke news check karo
- 🌐 URL se news check karo
- 📷 Newspaper image upload karke check karo
- 📊 Visual analytics (Pie, Bar, Line charts)
- 📋 History dashboard
- 🔐 JWT authentication

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS, Recharts
- **Backend**: Node.js, Express.js, MongoDB
- **AI Model**: Python, DistilBERT, HuggingFace Transformers

## ⚙️ Installation

### 1. Clone karo
```bash
git clone https://github.com/gana9696/Fake_News_Detection.git
cd Fake_News_Detection
```

### 2. Backend setup
```bash
cd backend
npm install
```

### 3. Frontend setup
```bash
cd frontend
npm install
```

### 4. Python setup
```bash
cd ai-model
pip install flask flask-cors pandas scikit-learn transformers torch pytesseract pillow
```

### 5. Environment variables
`backend/.env` file banao:
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret



### 6. Dataset
Kaggle se download karo:
[Fake and Real News Dataset](https://www.kaggle.com/datasets/clmentbisaillon/fake-and-real-news-dataset)

`ai-model/data/` mein rakho aur run karo:
```bash
python prepare_data.py
python train.py
```

### 7. Run karo

Backend:
```bash
cd backend
node server.js
```

Frontend:
```bash
cd frontend
npm run dev
```

## 📁 Project Structure

fake-news-detector/
├── frontend/          # React UI
├── backend/           # Node.js API
└── ai-model/          # Python BERT Model


## Ganesh Developer

Made with ❤️ as Final Year Project