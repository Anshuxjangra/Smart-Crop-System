# Smart Crop Yield Prediction & Recommendation System

This is a complete full-stack web application designed to predict crop yields and provide AI-driven agronomic recommendations.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS v4, Vite, Chart.js, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **AI Integration**: Google Gemini API (@google/generative-ai)

## Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally (default: `mongodb://localhost:27017/smart-crop`) or a MongoDB Atlas URI.
- A Google Gemini API Key.

## Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   - Create a `.env` file in the `backend` directory (one is already created for you).
   - Ensure the following variables are set:
     ```env
     PORT=5001
     MONGODB_URI=mongodb://localhost:27017/smart-crop
     GEMINI_API_KEY=your_actual_gemini_api_key_here
     ```
4. Start the backend server:
   ```bash
   npm run dev
   # or
   node server.js
   ```
   *(The server will run on http://localhost:5001)*

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *(The frontend will run on http://localhost:5173)*

## API Routes Explanation

### `POST /api/prediction/predict`
- **Description**: Receives crop details, calculates a simulated yield, fetches recommendations from the Gemini AI, and stores the record in MongoDB.
- **Request Body**:
  ```json
  {
    "location": "Punjab",
    "cropType": "wheat",
    "season": "Rabi",
    "area": 5.5,
    "soilType": "loamy"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "location": "Punjab",
      "cropType": "wheat",
      "season": "Rabi",
      "area": 5.5,
      "soilType": "loamy",
      "predictedYield": 12.34,
      "recommendation": "Use NPK fertilizer. Ensure timely irrigation...",
      "createdAt": "2026-04-28T..."
    }
  }
  ```

### `GET /api/prediction/history`
- **Description**: Fetches the 10 most recent prediction records from MongoDB.
- **Response**: Returns an array of prediction objects.

## Folder Structure

```
smart-crop-system/
├── backend/
│   ├── controllers/
│   │   └── predictionController.js  # Prediction and AI logic
│   ├── models/
│   │   └── PredictionData.js        # Mongoose Schema
│   ├── routes/
│   │   └── prediction.js            # Express routes
│   ├── server.js                    # Entry point
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Dashboard.jsx        # Results and Charts UI
    │   │   └── PredictionForm.jsx   # Input Form
    │   ├── App.jsx                  # Main Application Component
    │   ├── index.css                # Tailwind CSS v4 Configuration
    │   └── main.jsx
    ├── package.json
    └── vite.config.js               # Vite config with Tailwind plugin
```
