const Symptom = require('../models/Symptom');

// Comprehensive remedy database  
const remedyDatabase = {
  headache: {
    description: 'Pain or discomfort in the head or face area',
    causes: ['Tension', 'Stress', 'Dehydration', 'Eye strain', 'Lack of sleep'],
    remedies: [
      '🌿 Drink ginger tea (adrak chai) - grate fresh ginger in hot water',
      '🌿 Apply peppermint oil or eucalyptus oil on temples',
      '🌿 Drink tulsi (holy basil) tea - boil 5-7 tulsi leaves in water',
      '🌿 Cinnamon paste - mix cinnamon powder with water, apply on forehead',
      '💧 Stay well hydrated with water',
      '❄️ Apply cold compress on forehead',
      '😴 Rest in a quiet, dark room',
      '🧘 Practice deep breathing and relaxation'
    ],
    prevention: ['Maintain regular sleep schedule', 'Stay hydrated', 'Manage stress', 'Drink tulsi tea daily'],
    whenToSeeDoctor: 'If headaches are severe, frequent, or accompanied by vision changes'
  },
  fever: {
    description: 'Elevated body temperature',
    causes: ['Viral infections', 'Bacterial infections', 'Inflammation'],
    remedies: [
      '🌿 Tulsi (holy basil) tea - boil 10 leaves with black pepper and honey',
      '🌿 Ginger tea with honey - helps reduce fever naturally',
      '🧄 Garlic soup - crush 2-3 garlic cloves, boil in water with turmeric',
      '🌿 Coriander (dhania) water - soak coriander seeds overnight, drink the water',
      '🍋 Lemon and honey in warm water',
      '💧 Stay hydrated - drink plenty of fluids',
      '🛀 Lukewarm sponge bath',
      '😴 Get plenty of rest',
      '🌿 Fenugreek (methi) tea for relief'
    ],
    prevention: ['Wash hands frequently', 'Drink tulsi tea daily', 'Eat garlic regularly', 'Get vaccinated'],
    whenToSeeDoctor: 'If fever exceeds 103F or persists more than 3 days'
  },
  cough: {
    description: 'Reflex action to clear airways',
    causes: ['Viral infection', 'Allergies', 'Asthma', 'Postnasal drip'],
    remedies: [
      '🍯 Honey with warm water - 1 spoon honey in warm water, drink 2-3 times daily',
      '🌿 Tulsi and ginger tea - boil tulsi leaves with grated ginger',
      '🧄 Garlic and honey - crush garlic, mix with honey, take 1 spoon',
      '🌿 Turmeric milk (haldi doodh) - 1 tsp turmeric in warm milk before bed',
      '🍋 Ginger, honey, and lemon tea',
      '🌿 Mulethi (licorice) powder mixed with honey',
      '🧂 Steam inhalation with ajwain (carom seeds)',
      '🧂 Gargle with warm salt water',
      '💧 Stay well hydrated',
      '🌿 Black pepper and honey for dry cough'
    ],
    prevention: ['Avoid allergens', 'Drink tulsi tea daily', 'Eat honey regularly', 'Avoid smoke'],
    whenToSeeDoctor: 'If cough persists 3+ weeks, produces blood, or chest pain'
  },
  cold: {
    description: 'Viral infection of upper respiratory tract',
    causes: ['Rhinovirus', 'Coronavirus', 'Respiratory syncytial virus'],
    remedies: [
      '🌿 Tulsi tea - boil 10 tulsi leaves with ginger and black pepper',
      '🧄 Garlic soup - boil crushed garlic with turmeric and black pepper',
      '🍋 Warm lemon water with honey and ginger',
      '🌿 Turmeric milk (haldi doodh) before bed',
      '🧂 Steam inhalation with eucalyptus oil or ajwain',
      '🌿 Cinnamon tea with honey',
      '🧂 Gargle with warm salt water 2-3 times daily',
      '💃 Ginger and honey mixture',
      '💧 Drink plenty of warm fluids',
      '😴 Get adequate rest'
    ],
    prevention: ['Wash hands regularly', 'Drink tulsi tea daily', 'Eat garlic and ginger', 'Boost immunity with Ayurvedic herbs'],
    whenToSeeDoctor: 'If symptoms persist 10+ days or include high fever'
  },
  stomach: {
    description: 'Pain or discomfort in abdominal area',
    causes: ['Indigestion', 'Gas', 'Constipation', 'Food poisoning'],
    remedies: [
      '🌿 Ajwain (carom seeds) water - boil 1 tsp ajwain in water, drink warm',
      '🌿 Ginger tea - grate fresh ginger in hot water with honey',
      '🌿 Jeera (cumin) water - boil 1 tsp cumin seeds in water',
      '🌿 Pudina (mint) tea - fresh mint leaves boiled in water',
      '🩴 Hing (asafoetida) water - pinch of hing in warm water',
      '🍋 Lemon water - fresh lemon juice in warm water',
      '🌿 Fennel seeds (saunf) - chew after meals or make tea',
      '🧄 Garlic with warm water on empty stomach',
      '🌶️ Apply warm compress on abdomen',
      '🍚 Eat light, bland foods like khichdi'
    ],
    prevention: ['Eat slowly', 'Chew fennel seeds after meals', 'Drink ajwain water', 'Avoid trigger foods'],
    whenToSeeDoctor: 'If pain is severe or accompanied by vomiting or fever'
  },
  nausea: {
    description: 'Sensation of unease with urge to vomit',
    causes: ['Motion sickness', 'Pregnancy', 'Food poisoning', 'Medications'],
    remedies: [
      '🌿 Ginger (adrak) tea - grate fresh ginger, boil in water with honey',
      '🍋 Lemon water - squeeze fresh lemon in cold water',
      '🌿 Pudina (mint) leaves - chew fresh leaves or make tea',
      '🌿 Ajwain water - 1 tsp carom seeds boiled in water',
      '🌿 Cardamom (elaichi) tea - crush 2-3 pods, boil in water',
      '🦄 Clove (laung) - suck on 1-2 cloves',
      '🌿 Fennel (saunf) seeds - chew slowly',
      '🥩 Coconut water for hydration',
      '✨ Get fresh air',
      '🍚 Small, frequent bland meals'
    ],
    prevention: ['Drink ginger tea regularly', 'Avoid trigger foods', 'Stay hydrated', 'Chew fennel seeds'],
    whenToSeeDoctor: 'If accompanied by severe pain or persistent vomiting'
  },
  diarrhea: {
    description: 'Frequent loose watery bowel movements',
    causes: ['Viral infection', 'Bacterial infection', 'Food intolerance'],
    remedies: [
      '🌿 Jeera (cumin) water - boil cumin seeds, drink throughout the day',
      '🍌 Banana - eat ripe bananas for potassium',
      '🍚 Curd (yogurt) with a pinch of salt - natural probiotic',
      '🌿 Fenugreek (methi) seeds - soak overnight, eat in morning',
      '🍋 Lemon water with salt and sugar - homemade ORS',
      '🥩 Coconut water - natural electrolytes',
      '🍚 Rice water (kanji) - boil rice, drink the water',
      '🌿 Mint (pudina) tea',
      '🍏 Pomegranate juice or peel tea',
      '🍚 BRAT diet - banana, rice, applesauce, toast'
    ],
    prevention: ['Practice good hygiene', 'Drink boiled water', 'Eat curd daily', 'Safe food handling'],
    whenToSeeDoctor: 'If persists 2+ days, bloody stools, or high fever'
  },
  constipation: {
    description: 'Infrequent or difficult bowel movements',
    causes: ['Low fiber diet', 'Dehydration', 'Lack of exercise'],
    remedies: [
      '🌿 Triphala powder - 1 tsp with warm water before bed',
      '🌿 Isabgol (psyllium husk) - 1-2 tsp with water',
      '🥛 Warm milk with ghee before bed',
      '🌿 Aloe vera juice in the morning',
      '🍋 Warm lemon water on empty stomach',
      '🌿 Senna leaves tea (natural laxative)',
      '🫒 1 tbsp castor oil with warm milk',
      '🍌 Eat ripe bananas and papayas',
      '🥗 High fiber foods - vegetables, whole grains',
      '💧 Drink 8-10 glasses of water daily',
      '🚶 Regular exercise and walking'
    ],
    prevention: ['High-fiber diet', 'Stay hydrated', 'Take triphala regularly', 'Regular exercise'],
    whenToSeeDoctor: 'If persists 3+ weeks or severe pain'
  },
  backpain: {
    description: 'Pain in the back',
    causes: ['Muscle strain', 'Poor posture', 'Herniated disc'],
    remedies: ['Apply ice then heat', 'Gentle stretching', 'Pain relievers', 'Good posture', 'Rest'],
    prevention: ['Exercise regularly', 'Maintain good posture', 'Lift properly'],
    whenToSeeDoctor: 'If pain radiates down legs or causes numbness'
  },
  insomnia: {
    description: 'Difficulty falling or staying asleep',
    causes: ['Stress', 'Anxiety', 'Poor sleep habits', 'Caffeine'],
    remedies: [
      '🥛 Warm turmeric milk (haldi doodh) before bed',
      '🌿 Ashwagandha powder - 1 tsp with warm milk',
      '🌿 Brahmi tea or powder',
      '🍯 Warm milk with honey and nutmeg',
      '🌿 Chamomile or lavender tea',
      '🥜 Almond milk with saffron',
      '🍌 Banana before bed (natural melatonin)',
      '💃 Warm foot massage with sesame oil',
      '🧘 Practice pranayama and meditation',
      '📵 Avoid screens 1 hour before bed',
      '🌙 Maintain regular sleep schedule'
    ],
    prevention: ['Drink ashwagandha regularly', 'Practice yoga', 'Avoid caffeine after 4pm', 'Meditation'],
    whenToSeeDoctor: 'If persists 3+ weeks or impacts daily life'
  },
  anxiety: {
    description: 'Excessive worry nervousness or fear',
    causes: ['Stress', 'Trauma', 'Genetics', 'Medical conditions'],
    remedies: ['Deep breathing', 'Progressive muscle relaxation', 'Regular exercise', 'Meditation', 'Limit caffeine'],
    prevention: ['Stress management', 'Regular exercise', 'Social support'],
    whenToSeeDoctor: 'If anxiety is severe or interfering with daily activities'
  },
  depression: {
    description: 'Persistent feelings of sadness',
    causes: ['Brain chemistry', 'Genetics', 'Life events', 'Medical conditions'],
    remedies: ['Seek professional help', 'Exercise regularly', 'Regular sleep', 'Balanced diet', 'Stay connected'],
    prevention: ['Stress management', 'Social connections', 'Regular exercise'],
    whenToSeeDoctor: 'Professional help important; seek immediate care if thoughts of self-harm'
  },
  diabetes: {
    description: 'Body cannot properly process blood sugar',
    causes: ['Genetics', 'Obesity', 'Inactivity', 'Poor diet'],
    remedies: [
      '🌿 Karela (bitter gourd) juice on empty stomach',
      '🌿 Fenugreek (methi) seeds - soak overnight, eat in morning',
      '🌿 Jamun (Indian blackberry) seeds powder',
      '🌿 Cinnamon powder - 1 tsp in warm water',
      '🌿 Neem leaves - chew 4-5 leaves daily',
      '🌿 Amla (Indian gooseberry) juice',
      '🧄 Garlic - 2-3 cloves daily',
      '🌿 Tulsi leaves - chew 2-3 leaves daily',
      '🥗 Low glycemic diet - whole grains, vegetables',
      '🚶 Regular exercise - 30 min daily walk',
      '⚠️ Monitor blood sugar regularly',
      '💊 Take prescribed medications'
    ],
    prevention: ['Healthy diet', 'Regular exercise', 'Maintain healthy weight', 'Drink karela juice regularly'],
    whenToSeeDoctor: 'Regular medical supervision required'
  },
  asthma: {
    description: 'Chronic condition causing breathing difficulty',
    causes: ['Allergens', 'Exercise', 'Cold air', 'Respiratory infections'],
    remedies: ['Use prescribed inhalers', 'Avoid triggers', 'Breathing exercises', 'Keep rescue inhaler accessible'],
    prevention: ['Avoid triggers', 'Take medications as prescribed', 'Get flu vaccine'],
    whenToSeeDoctor: 'Always work with doctor; seek emergency care for severe attacks'
  },
  arthritis: {
    description: 'Joint inflammation causing pain and stiffness',
    causes: ['Aging', 'Injury', 'Genetics', 'Autoimmune conditions'],
    remedies: [
      '🌿 Turmeric with black pepper - 1 tsp turmeric + pinch black pepper in warm milk',
      '🧄 Garlic - eat 2-3 raw cloves daily on empty stomach',
      '🌿 Ginger tea - fresh ginger boiled in water',
      '🫒 Massage with warm mustard oil or sesame oil',
      '🌿 Ashwagandha powder for inflammation',
      '🌿 Fenugreek (methi) seeds - soak overnight, eat in morning',
      '🌿 Guggul (Indian bdellium) supplement',
      '🥗 Anti-inflammatory diet - avoid processed foods',
      '♨️ Apply warm compress to affected joints',
      '🧘 Gentle yoga and stretching',
      '🏋️ Low-impact exercises like swimming'
    ],
    prevention: ['Turmeric milk daily', 'Maintain healthy weight', 'Regular exercise', 'Anti-inflammatory diet'],
    whenToSeeDoctor: 'If joint pain is severe or limits daily activities'
  },
  migraine: {
    description: 'Severe headache with nausea and light sensitivity',
    causes: ['Hormonal changes', 'Stress', 'Certain foods', 'Weather changes'],
    remedies: ['Rest in dark room', 'Cold compress', 'Stay hydrated', 'Small amounts of caffeine', 'Pain relievers'],
    prevention: ['Identify triggers', 'Regular sleep', 'Stress management'],
    whenToSeeDoctor: 'If migraines are frequent or severe'
  },
  allergies: {
    description: 'Immune system reaction to foreign substances',
    causes: ['Pollen', 'Dust mites', 'Pet dander', 'Certain foods'],
    remedies: ['Avoid allergens', 'Air purifiers', 'Antihistamines', 'Nasal sprays', 'Saline rinses'],
    prevention: ['Identify triggers', 'Keep home clean', 'Monitor pollen counts'],
    whenToSeeDoctor: 'If symptoms are severe or cause breathing difficulty'
  },
  acne: {
    description: 'Skin condition causing pimples',
    causes: ['Hormones', 'Bacteria', 'Excess oil', 'Clogged pores'],
    remedies: [
      '🌿 Neem paste - grind neem leaves, apply on face',
      '🌿 Turmeric and milk - make paste, apply as face mask',
      '🍯 Honey and cinnamon mask',
      '🥒 Cucumber juice - apply on face',
      '🍋 Lemon juice (diluted) on affected areas',
      '🌿 Aloe vera gel - apply directly',
      '🌿 Tea tree oil (diluted) on pimples',
      '🧄 Garlic - rub raw garlic on acne (antibacterial)',
      '🌿 Tulsi leaves paste',
      '🧘 Reduce stress with yoga/meditation',
      '💧 Drink plenty of water',
      '🚻 Wash face twice daily with mild cleanser',
      '🚫 Avoid touching face or picking pimples'
    ],
    prevention: ['Good hygiene', 'Drink neem tea', 'Eat healthy diet', 'Remove makeup before bed', 'Avoid oily foods'],
    whenToSeeDoctor: 'If over-the-counter treatments do not work or severe scarring'
  },
  hypertension: {
    description: 'High blood pressure',
    causes: ['Genetics', 'Poor diet', 'Lack of exercise', 'Obesity', 'Stress'],
    remedies: [
      '🧄 Garlic - 2-3 raw cloves daily on empty stomach',
      '🌿 Arjuna bark powder - 1 tsp with warm water',
      '🥩 Coconut water daily',
      '🍋 Lemon water with honey in morning',
      '🌿 Ashwagandha for stress reduction',
      '🍌 Banana - rich in potassium',
      '🌿 Brahmi tea for calming',
      '🥗 DASH diet - reduce sodium, increase fruits/vegetables',
      '🧘 Yoga and meditation daily',
      '🚶 Regular exercise - 30 min walking',
      '🥗 Avoid excess salt, processed foods',
      '💊 Take prescribed medications'
    ],
    prevention: ['Healthy diet', 'Regular exercise', 'Maintain healthy weight', 'Stress management', 'Limit salt'],
    whenToSeeDoctor: 'Regular monitoring required'
  },
};

const getRemedy = async (req, res) => {
  try {
    const { symptom } = req.body;
    if (!symptom) return res.status(400).json({ message: 'Symptom required' });
    
    const lower = symptom.toLowerCase();
    let match = null;
    let key = null;
    
    for (const [k, v] of Object.entries(remedyDatabase)) {
      if (lower.includes(k)) { match = v; key = k; break; }
    }
    
    let remedy = '';
    if (match) {
      remedy = '**' + key.toUpperCase() + '**\n\n' + match.description + '\n\n';
      remedy += '**Common Causes:**\n' + match.causes.map((c,i) => (i+1) + '. ' + c).join('\n') + '\n\n';
      remedy += '**Remedies:**\n' + match.remedies.map((r,i) => (i+1) + '. ' + r).join('\n') + '\n\n';
      remedy += '**Prevention:**\n' + match.prevention.map(p => ' ' + p).join('\n') + '\n\n';
      remedy += '**When to See a Doctor:** ' + match.whenToSeeDoctor + '\n\n';
      remedy += ' **Disclaimer:** For educational purposes only. Consult a healthcare professional.';
    } else {
      remedy = 'I understand you are asking about "' + symptom + '". General advice: Rest, stay hydrated, eat well, get sleep, manage stress. Seek medical attention if symptoms are severe or persistent.';
    }
    
    res.json({ symptom, remedy });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllSymptoms = async (req, res) => {
  try {
    const symptoms = await Symptom.find();
    res.json(symptoms);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getSymptomById = async (req, res) => {
  try {
    const symptom = await Symptom.findById(req.params.id);
    if (!symptom) return res.status(404).json({ message: 'Symptom not found' });
    res.json(symptom);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getRemedy, getAllSymptoms, getSymptomById };
