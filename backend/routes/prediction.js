const express = require('express');
const router = express.Router();
const predictionController = require('../controllers/predictionController');

// Route to get a prediction and recommendations
router.post('/predict', predictionController.predictYield);

// Route to fetch past history
router.get('/history', predictionController.getHistory);

module.exports = router;
