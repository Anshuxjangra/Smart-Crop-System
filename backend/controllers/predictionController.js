const { GoogleGenerativeAI } = require('@google/generative-ai');
const PredictionData = require('../models/PredictionData');

// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY;
let genAI = null;
if (apiKey) {
  genAI = new GoogleGenerativeAI(apiKey);
}

// Basic simulation logic for yield prediction (tons per acre)
const simulateYield = (cropType, area, soilType) => {
  // Base yields per acre (in tons)
  const baseYields = {
    wheat: 1.5,
    rice: 2.0,
    corn: 3.5,
    soybean: 1.2,
    cotton: 0.8,
  };

  const soilMultipliers = {
    clay: 0.9,
    sandy: 0.8,
    loamy: 1.2,
    silt: 1.1,
  };

  const base = baseYields[cropType.toLowerCase()] || 1.5;
  const multiplier = soilMultipliers[soilType.toLowerCase()] || 1.0;
  
  // Predict total yield
  const predictedPerAcre = base * multiplier;
  // Add some slight randomization
  const randomFactor = 0.95 + Math.random() * 0.1; 
  
  return parseFloat((predictedPerAcre * area * randomFactor).toFixed(2));
};

exports.predictYield = async (req, res) => {
  try {
    const { location, cropType, season, area, soilType } = req.body;

    if (!location || !cropType || !season || !area || !soilType) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    // 1. Calculate prediction
    const predictedYield = simulateYield(cropType, area, soilType);

    // 2. Get recommendations using Gemini API
    let recommendation = "Gemini API key not configured. Ensure standard practices for this crop.";
    if (genAI) {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      const prompt = `Act as an expert agronomist. 
I am planning to plant ${cropType} in ${location} during the ${season} season. 
The area is ${area} acres and the soil type is ${soilType}. 
Provide 2-3 short, specific recommendations for best practices, optimal fertilizers, and potential alternative crops suitable for these conditions. Keep it concise (max 3 sentences).`;
      
      try {
        const result = await model.generateContent(prompt);
        recommendation = result.response.text().trim();
      } catch (geminiError) {
        console.error("Gemini API Error:", geminiError);
        recommendation = "Error fetching recommendations from AI. Please try again later.";
      }
    }

    // 3. Save to MongoDB
    const newPrediction = new PredictionData({
      location,
      cropType,
      season,
      area,
      soilType,
      predictedYield,
      recommendation
    });
    
    try {
      await newPrediction.save();
    } catch (dbError) {
      console.warn("MongoDB is not connected or save failed. Skipping database save for this request.");
    }

    res.status(200).json({
      success: true,
      data: newPrediction
    });

  } catch (error) {
    console.error("Prediction Controller Error:", error);
    res.status(500).json({ error: 'Server Error' });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const history = await PredictionData.find().sort({ createdAt: -1 }).limit(10);
    res.status(200).json({ success: true, data: history });
  } catch (error) {
    console.error("History Controller Error:", error);
    res.status(500).json({ error: 'Server Error' });
  }
};
