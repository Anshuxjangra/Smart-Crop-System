const mongoose = require('mongoose');

const predictionDataSchema = new mongoose.Schema({
  location: { type: String, required: true },
  cropType: { type: String, required: true },
  season: { type: String, required: true },
  area: { type: Number, required: true },
  soilType: { type: String, required: true },
  predictedYield: { type: Number, required: true },
  recommendation: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('PredictionData', predictionDataSchema);
