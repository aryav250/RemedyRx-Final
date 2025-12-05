// Preset remedy database
const presetRemedies = {
  'cold': {
    symptoms: 'Cold',
    likelyCause: 'Common cold is a viral infection affecting your upper respiratory tract.',
    remedies: [
      '1. **Rest**: Get 7-9 hours of sleep to help your immune system fight the infection.',
      '2. **Ginger Tea**: Boil fresh ginger in water with honey and lemon. Ginger reduces inflammation and soothes throat.',
      '3. **Honey**: A spoonful of honey helps suppress cough (not for children under 1 year). Mix with warm water or tea.',
      '4. **Fluids**: Drink plenty of water, herbal teas, and warm broths to stay hydrated and loosen congestion.',
      '5. **Garlic**: Eat raw or cooked garlic, or add to meals. Garlic has antimicrobial and immune-boosting properties.'
    ],
    prevention: [
      '- Wash hands frequently for at least 20 seconds.',
      '- Avoid touching your face, especially eyes, nose, and mouth.'
    ],
    whenToSeek: 'Seek care if symptoms persist beyond 10 days, you have a high fever (>103°F), difficulty breathing, or chest pain.',
    disclaimer: 'This information is for educational purposes and should not replace professional medical advice.'
  },
  
  'headache': {
    symptoms: 'Headache',
    likelyCause: 'Headaches can be caused by tension, dehydration, stress, or lack of sleep.',
    remedies: [
      '1. **Hydration**: Drink a glass of water immediately. Dehydration is a common headache trigger.',
      '2. **Rest**: Lie down in a dark, quiet room for 15-20 minutes to relax your mind and muscles.',
      '3. **Cold/Warm Compress**: Apply a cold compress to your forehead or a warm compress to your neck for relief.',
      '4. **Peppermint Tea**: Peppermint can relax muscles and improve blood flow. Brew fresh peppermint leaves in hot water.',
      '5. **Massage**: Gently massage your temples, neck, and shoulder muscles in circular motions for 5 minutes.'
    ],
    prevention: [
      '- Maintain regular sleep schedule (7-9 hours per night).',
      '- Manage stress through meditation, yoga, or deep breathing exercises.'
    ],
    whenToSeek: 'Seek care immediately if you have a severe sudden headache, high fever, neck stiffness, vision changes, or confusion.',
    disclaimer: 'This information is for educational purposes and should not replace professional medical advice.'
  },

  'cough': {
    symptoms: 'Cough',
    likelyCause: 'Cough is usually caused by viral infections, allergies, or irritation in the throat.',
    remedies: [
      '1. **Honey**: Take a spoonful of honey 2-3 times daily. It coats the throat and suppresses cough reflex.',
      '2. **Turmeric Milk**: Mix turmeric with warm milk and drink before bed. Turmeric has anti-inflammatory properties.',
      '3. **Lemon & Honey Water**: Mix fresh lemon juice with honey in warm water. Soothes throat and provides vitamin C.',
      '4. **Eucalyptus Steam**: Boil water with eucalyptus leaves and breathe in the steam to clear congestion.',
      '5. **Ginger Lozenges**: Suck on ginger candies or make your own by mixing powdered ginger with honey.'
    ],
    prevention: [
      '- Avoid smoking and secondhand smoke.',
      '- Stay away from air pollutants and strong chemical fumes.'
    ],
    whenToSeek: 'Seek care if cough persists beyond 3 weeks, produces blood, or is accompanied by chest pain and shortness of breath.',
    disclaimer: 'This information is for educational purposes and should not replace professional medical advice.'
  },

  'sore_throat': {
    symptoms: 'Sore Throat',
    likelyCause: 'Sore throat is usually caused by viral infections like cold or flu, sometimes bacterial.',
    remedies: [
      '1. **Warm Salt Water Gargle**: Mix 1/2 teaspoon salt in warm water. Gargle 3-4 times daily to reduce inflammation.',
      '2. **Honey Lemon Water**: Mix honey and lemon in warm water. Both have soothing and antibacterial properties.',
      '3. **Ice Cream or Popsicles**: Cold dairy products numb the throat and provide comfort (choose sugar-free if possible).',
      '4. **Apple Cider Vinegar Gargle**: Mix 1 tablespoon vinegar with warm water. Anti-inflammatory and antibacterial.',
      '5. **Throat Lozenges**: Use natural lozenges with ginger, honey, or eucalyptus for relief and moisture.'
    ],
    prevention: [
      '- Avoid talking loudly or whispering for extended periods.',
      '- Keep indoor air moist using a humidifier.'
    ],
    whenToSeek: 'Seek care if sore throat lasts beyond 1 week, you have difficulty swallowing saliva, high fever, or enlarged tonsils with white patches.',
    disclaimer: 'This information is for educational purposes and should not replace professional medical advice.'
  },

  'fever': {
    symptoms: 'Fever',
    likelyCause: 'Fever is your body\'s way of fighting infection. It\'s usually caused by viral or bacterial infections.',
    remedies: [
      '1. **Rest**: Get adequate sleep. Your body heals best when resting.',
      '2. **Hydration**: Drink lots of water, herbal tea, and light broths. Fever causes fluid loss.',
      '3. **Cool Compress**: Apply a damp, cool (not cold) cloth to your forehead and neck.',
      '4. **Ginger Tea**: Fresh ginger helps reduce fever naturally. Add honey and lemon for additional benefits.',
      '5. **Light Meals**: Eat nutrient-rich but light foods like soups, fruits, and vegetables.'
    ],
    prevention: [
      '- Maintain good hygiene and wash hands frequently.',
      '- Stay away from people who are sick.'
    ],
    whenToSeek: 'Seek immediate care if fever is >104°F, accompanied by seizures, confusion, severe headache, rash, or difficulty breathing.',
    disclaimer: 'This information is for educational purposes and should not replace professional medical advice.'
  },

  'default': {
    symptoms: 'General Condition',
    likelyCause: 'Please consult a healthcare provider for proper diagnosis.',
    remedies: [
      '1. **Rest**: Ensure adequate rest to help your body recover.',
      '2. **Hydration**: Drink plenty of water throughout the day.',
      '3. **Healthy Diet**: Eat nutritious foods including fruits, vegetables, and whole grains.',
      '4. **Stress Management**: Practice relaxation techniques like yoga or meditation.',
      '5. **Regular Exercise**: Maintain light physical activity when feeling better.'
    ],
    prevention: [
      '- Maintain a balanced diet and regular exercise routine.',
      '- Get vaccinated as recommended by health authorities.'
    ],
    whenToSeek: 'If symptoms persist or worsen, consult a healthcare professional.',
    disclaimer: 'This information is for educational purposes and should not replace professional medical advice.'
  }
};

// Helper function to find matching remedy
function findRemedy(symptom) {
  const key = symptom.toLowerCase().trim();
  
  // Exact match
  if (presetRemedies[key]) {
    return presetRemedies[key];
  }
  
  // Partial match
  for (const [remedyKey, remedy] of Object.entries(presetRemedies)) {
    if (remedyKey !== 'default' && key.includes(remedyKey)) {
      return remedy;
    }
  }
  
  // Default remedy
  return presetRemedies.default;
}



// GET REMEDY (NO HISTORY) - Returns preset remedies
const getAIRemedy = async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms || symptoms.trim() === "") {
      return res.status(400).json({
        message: "Symptoms are required",
        error: "Please provide symptoms to get remedies"
      });
    }

    // Find matching remedy from preset database
    const remedy = findRemedy(symptoms);

    res.json({
      symptoms: symptoms,
      likely_cause: remedy.likelyCause,
      remedies: remedy.remedies,
      prevention: remedy.prevention,
      when_to_seek_care: remedy.whenToSeek,
      disclaimer: remedy.disclaimer,
      source: "Preset natural remedies database",
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error("Error getting remedy:", error);
    res.status(500).json({
      message: "Error retrieving remedy",
      error: error.message
    });
  }
};

// GET REMEDY (WITH HISTORY) - Returns preset remedies
const getAIRemedyWithHistory = async (req, res) => {
  try {
    const { symptoms, conversationHistory } = req.body;

    if (!symptoms) {
      return res.status(400).json({ message: "Symptoms are required" });
    }

    // Find matching remedy from preset database
    const remedy = findRemedy(symptoms);

    res.json({
      symptoms: symptoms,
      likely_cause: remedy.likelyCause,
      remedies: remedy.remedies,
      prevention: remedy.prevention,
      when_to_seek_care: remedy.whenToSeek,
      disclaimer: remedy.disclaimer,
      source: "Preset natural remedies database",
      conversation_history_count: conversationHistory ? conversationHistory.length : 0,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error("Error getting remedy with history:", error);
    res.status(500).json({
      message: "Error retrieving remedy",
      error: error.message
    });
  }
};


module.exports = {
  getAIRemedy,
  getAIRemedyWithHistory
};
