const OpenAI = require('openai');

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Get AI-powered natural remedies based on symptoms
 */
const getAIRemedy = async (req, res) => {
  try {
    const { symptoms } = req.body;

    // Validate input
    if (!symptoms || symptoms.trim().length === 0) {
      return res.status(400).json({ 
        message: 'Symptoms are required',
        error: 'Please provide symptoms to get remedies'
      });
    }

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
      return res.status(500).json({ 
        message: 'OpenAI API key not configured',
        error: 'Please add your OpenAI API key to the .env file'
      });
    }

    // Create the prompt for OpenAI
    const prompt = `You are a knowledgeable natural medicine expert specializing in home remedies, Ayurvedic treatments, and holistic healing. A person is experiencing the following symptoms: "${symptoms}"

Please provide:
1. A brief description of what might be causing these symptoms
2. 5-7 natural remedies they can try at home (include herbs, spices, foods, and lifestyle changes commonly found in Indian/Ayurvedic medicine)
3. Prevention tips
4. When they should see a doctor

Format your response in a clear, structured way using markdown. Include emojis where appropriate to make it more engaging. Focus on safe, natural remedies that are commonly available.

Important: Add a disclaimer that this is for educational purposes only and they should consult a healthcare professional for serious concerns.`;

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a helpful natural medicine expert who provides safe, practical home remedies and Ayurvedic solutions. You always remind people to seek professional medical help when needed."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 800
    });

    // Extract the response
    const remedy = completion.choices[0].message.content;

    res.json({
      symptoms,
      remedy,
      source: 'AI-powered natural remedies',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error getting AI remedy:', error);
    
    // Handle specific OpenAI errors
    if (error.status === 401) {
      return res.status(401).json({
        message: 'Invalid OpenAI API key',
        error: 'Please check your OpenAI API key in the .env file'
      });
    }
    
    if (error.status === 429) {
      return res.status(429).json({
        message: 'Rate limit exceeded',
        error: 'Too many requests. Please try again later.'
      });
    }

    res.status(500).json({ 
      message: 'Error generating remedy',
      error: error.message 
    });
  }
};

/**
 * Get AI-powered remedy with conversation history
 */
const getAIRemedyWithHistory = async (req, res) => {
  try {
    const { symptoms, conversationHistory } = req.body;

    if (!symptoms) {
      return res.status(400).json({ 
        message: 'Symptoms are required'
      });
    }

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
      return res.status(500).json({ 
        message: 'OpenAI API key not configured'
      });
    }

    // Build messages array with conversation history
    const messages = [
      {
        role: "system",
        content: "You are a helpful natural medicine expert who provides safe, practical home remedies and Ayurvedic solutions. You always remind people to seek professional medical help when needed."
      }
    ];

    // Add conversation history if provided
    if (conversationHistory && Array.isArray(conversationHistory)) {
      messages.push(...conversationHistory);
    }

    // Add current user message
    messages.push({
      role: "user",
      content: `Symptoms: ${symptoms}\n\nPlease provide natural remedies for these symptoms. Include home remedies, Ayurvedic treatments, prevention tips, and when to see a doctor. Use emojis and markdown formatting.`
    });

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: messages,
      temperature: 0.7,
      max_tokens: 800
    });

    const remedy = completion.choices[0].message.content;

    res.json({
      symptoms,
      remedy,
      source: 'AI-powered natural remedies',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error getting AI remedy with history:', error);
    res.status(500).json({ 
      message: 'Error generating remedy',
      error: error.message 
    });
  }
};

module.exports = { 
  getAIRemedy,
  getAIRemedyWithHistory
};
