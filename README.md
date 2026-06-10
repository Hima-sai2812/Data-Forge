# DataForge - AI-Powered Data Cleaning Platform

A full-stack application for cleaning and analyzing datasets using AI.

## Project Structure

```
data-forge-final-1/
├── frontend/          # React frontend
├── backend/           # FastAPI backend
├── README.md
└── package.json       # Root scripts for running both
```

## Prerequisites

- Node.js (v16 or higher)
- Python (v3.9 or higher)
- npm or yarn

## Quick Start (VS Code)

### 1. Clone the repository
```bash
git clone https://github.com/mani1715/data-forge-final-1.git
cd data-forge-final-1
```

### 2. Install Backend Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 4. Run the Application

**Option 1: Run separately (Recommended)**

Terminal 1 - Backend:
```bash
cd backend
python server.py
```
Backend runs at: http://localhost:8000

Terminal 2 - Frontend:
```bash
cd frontend
npm start
```
Frontend runs at: http://localhost:3000

**Option 2: Using root package.json**
```bash
# From root directory
npm install
npm run dev
```

## Environment Variables

### Frontend (.env)
```
REACT_APP_BACKEND_URL=http://localhost:8000
```

### Backend (.env)
```
PORT=8000
```

## Features

- **Upload CSV/Excel files** - Supports large datasets
- **AI-powered data cleaning** - Mean, Median, Mode, AI strategies
- **Remove duplicates** - Intelligent duplicate detection
- **Remove outliers** - IQR-based outlier removal
- **Clean text data** - Remove special characters (#, !!, etc.)
- **Visualizations** - Charts and graphs for data analysis
- **Download cleaned data** - Export as CSV

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Health check |
| POST | /api/upload | Upload file |
| POST | /api/action | Perform cleaning action |
| GET | /api/download | Download cleaned data |

## Tech Stack

- **Frontend**: React, Recharts, Lucide Icons, Axios
- **Backend**: FastAPI, Pandas, NumPy
- **Styling**: CSS with modern design

## Troubleshooting

### CORS Error
Make sure backend is running on port 8000 and frontend .env has correct URL.

### 404 Error
Ensure both frontend and backend are running. Check the terminal for errors.

### Module not found
Run `pip install -r requirements.txt` in backend folder.
Run `npm install` in frontend folder.

## License

MIT
