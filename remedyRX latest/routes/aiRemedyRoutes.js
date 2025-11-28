const express = require('express');
const { getAIRemedy, getAIRemedyWithHistory } = require('../controllers/aiRemedyController');

const router = express.Router();

// POST /api/ai-remedy - Get AI-powered natural remedies
router.post('/', getAIRemedy);

// POST /api/ai-remedy/chat - Get AI remedy with conversation history
router.post('/chat', getAIRemedyWithHistory);

module.exports = router;
