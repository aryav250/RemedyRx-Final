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
  obesity: {
    description: 'Excessive body fat accumulation',
    causes: ['Poor diet', 'Lack of exercise', 'Genetics', 'Hormonal issues'],
    remedies: [
      '🍋 Warm lemon water with honey on empty stomach',
      '🌿 Triphala powder - 1 tsp before bed',
      '🍵 Green tea 2-3 times daily',
      '🧄 Garlic with warm water in morning',
      '🌿 Ginger tea before meals',
      '🥗 High fiber diet - vegetables, whole grains',
      '🏃 Regular exercise - 45 min daily',
      '💧 Drink 8-10 glasses of water',
      '🍽️ Portion control and mindful eating',
      '😴 Get 7-8 hours of quality sleep',
      '🚫 Avoid processed foods and sugary drinks'
    ],
    prevention: ['Balanced diet', 'Regular exercise', 'Adequate sleep', 'Stress management'],
    whenToSeeDoctor: 'If BMI is over 30 or health complications arise'
  },
  thyroid: {
    description: 'Thyroid gland disorder affecting metabolism',
    causes: ['Autoimmune conditions', 'Iodine deficiency', 'Genetics', 'Stress'],
    remedies: [
      '🥩 Coconut oil - 1 tbsp daily',
      '🧄 Garlic - 2-3 cloves daily',
      '🌿 Ashwagandha powder for thyroid balance',
      '🐟 Include iodine-rich foods - fish, seaweed',
      '🌰 Brazil nuts - selenium source',
      '🌿 Guggul supplement',
      '🥗 Avoid goitrogenic foods if hypothyroid',
      '🧘 Yoga and pranayama',
      '💊 Take prescribed thyroid medication',
      '🩺 Regular thyroid level monitoring'
    ],
    prevention: ['Balanced diet', 'Stress management', 'Regular check-ups', 'Adequate iodine intake'],
    whenToSeeDoctor: 'Regular monitoring required for thyroid management'
  },
  anemia: {
    description: 'Low red blood cell count or hemoglobin',
    causes: ['Iron deficiency', 'Vitamin B12 deficiency', 'Blood loss', 'Chronic disease'],
    remedies: [
      '🍎 Pomegranate juice daily',
      '🥬 Spinach and green leafy vegetables',
      '🍇 Raisins and dates - soak overnight',
      '🥜 Beetroot juice with honey',
      '🌿 Amla (Indian gooseberry) juice',
      '🍖 Iron-rich foods - meat, beans, lentils',
      '🍊 Vitamin C foods to enhance iron absorption',
      '🌿 Fenugreek seeds - soak and eat',
      '🥛 Avoid tea/coffee with meals',
      '💊 Iron supplements as prescribed'
    ],
    prevention: ['Iron-rich diet', 'Vitamin B12 intake', 'Regular blood tests', 'Treat underlying causes'],
    whenToSeeDoctor: 'If experiencing severe fatigue, weakness, or dizziness'
  },
  gastritis: {
    description: 'Inflammation of stomach lining',
    causes: ['H. pylori infection', 'Excessive alcohol', 'NSAIDs', 'Stress'],
    remedies: [
      '🥩 Coconut water - natural antacid',
      '🌿 Aloe vera juice in morning',
      '🍯 Honey with warm water',
      '🌿 Chamomile tea - soothes stomach',
      '🌿 Licorice (mulethi) tea',
      '🧄 Ginger tea for inflammation',
      '🍌 Bananas - protective for stomach lining',
      '🥔 Potato juice on empty stomach',
      '🍚 Bland diet - rice, khichdi',
      '🚫 Avoid spicy, acidic, and fried foods'
    ],
    prevention: ['Avoid trigger foods', 'Limit alcohol', 'Manage stress', 'Avoid NSAIDs'],
    whenToSeeDoctor: 'If symptoms persist or severe abdominal pain'
  },
  eczema: {
    description: 'Inflammatory skin condition causing itchy rashes',
    causes: ['Genetics', 'Allergens', 'Dry skin', 'Immune system dysfunction'],
    remedies: [
      '🥩 Coconut oil - apply on affected areas',
      '🌿 Neem paste - antibacterial properties',
      '🌿 Aloe vera gel - soothing effect',
      '🌿 Turmeric paste with water',
      '🍯 Honey and cinnamon paste',
      '🛁 Oatmeal bath for itching relief',
      '💧 Keep skin moisturized',
      '🧴 Use mild, fragrance-free products',
      '🥗 Anti-inflammatory diet',
      '🚫 Avoid triggers and allergens'
    ],
    prevention: ['Moisturize regularly', 'Avoid harsh soaps', 'Identify triggers', 'Manage stress'],
    whenToSeeDoctor: 'If infection develops or severe symptoms'
  },
  bronchitis: {
    description: 'Inflammation of bronchial tubes',
    causes: ['Viral infections', 'Smoking', 'Air pollution', 'Bacterial infections'],
    remedies: [
      '🌿 Ginger tea with honey',
      '🌿 Tulsi leaves - 5-7 boiled in water',
      '🧄 Garlic and honey mixture',
      '🌿 Turmeric milk before bed',
      '🧂 Steam inhalation with eucalyptus oil',
      '🍯 Honey with warm water',
      '🧂 Gargle with salt water',
      '💧 Stay well hydrated',
      '😴 Get adequate rest',
      '🚭 Avoid smoking and pollutants'
    ],
    prevention: ['Avoid smoking', 'Stay away from pollutants', 'Wash hands regularly', 'Get vaccinated'],
    whenToSeeDoctor: 'If breathing difficulty, high fever, or persistent symptoms'
  },
  sinusitis: {
    description: 'Inflammation of sinuses',
    causes: ['Viral infections', 'Allergies', 'Nasal polyps', 'Deviated septum'],
    remedies: [
      '🧂 Steam inhalation with eucalyptus oil',
      '🧂 Saline nasal rinse',
      '🌿 Ginger tea with honey',
      '🧄 Garlic - natural antibiotic',
      '🌿 Turmeric milk for inflammation',
      '♨️ Warm compress on face',
      '🌶️ Spicy foods to clear sinuses',
      '💧 Stay hydrated',
      '😴 Sleep with head elevated',
      '🚫 Avoid allergens and irritants'
    ],
    prevention: ['Avoid allergens', 'Stay hydrated', 'Use humidifier', 'Good hygiene'],
    whenToSeeDoctor: 'If symptoms last more than 10 days or severe pain'
  },
  uti: {
    description: 'Urinary tract infection',
    causes: ['Bacteria', 'Poor hygiene', 'Dehydration', 'Holding urine too long'],
    remedies: [
      '💧 Drink plenty of water - 8-10 glasses',
      '🍋 Cranberry juice - prevents bacteria adhesion',
      '🥩 Coconut water - natural diuretic',
      '🧄 Garlic - antibacterial properties',
      '🌿 Coriander water - boil seeds, drink',
      '🍌 Banana for potassium',
      '🧃 Barley water',
      '🚻 Good personal hygiene',
      '🚽 Urinate frequently, don\'t hold',
      '💊 Take prescribed antibiotics'
    ],
    prevention: ['Stay hydrated', 'Good hygiene', 'Urinate after intercourse', 'Wear breathable underwear'],
    whenToSeeDoctor: 'If fever, blood in urine, or severe pain'
  },
  psoriasis: {
    description: 'Autoimmune skin condition with scaly patches',
    causes: ['Genetics', 'Immune system', 'Stress', 'Infections'],
    remedies: [
      '🌿 Turmeric paste on affected areas',
      '🌿 Aloe vera gel application',
      '🥩 Coconut oil massage',
      '🌿 Neem oil or neem bath',
      '🧂 Dead sea salt bath',
      '🍯 Honey and oatmeal paste',
      '☀️ Moderate sun exposure',
      '🧘 Stress reduction techniques',
      '🥗 Anti-inflammatory diet',
      '🚫 Avoid triggers - alcohol, smoking'
    ],
    prevention: ['Manage stress', 'Moisturize skin', 'Avoid triggers', 'Healthy diet'],
    whenToSeeDoctor: 'For proper diagnosis and treatment plan'
  },
  gout: {
    description: 'Arthritis caused by uric acid buildup',
    causes: ['High purine diet', 'Genetics', 'Obesity', 'Alcohol'],
    remedies: [
      '🍒 Cherry juice - reduces uric acid',
      '🍋 Lemon water daily',
      '🧄 Garlic - anti-inflammatory',
      '🌿 Ginger tea',
      '🍎 Apple cider vinegar with water',
      '💧 Drink plenty of water',
      '❄️ Cold compress on affected joint',
      '🚫 Avoid red meat, organ meats, seafood',
      '🚫 Limit alcohol',
      '💊 Take prescribed medications'
    ],
    prevention: ['Low purine diet', 'Stay hydrated', 'Maintain healthy weight', 'Limit alcohol'],
    whenToSeeDoctor: 'During acute attacks or for management plan'
  },
  kidneystone: {
    description: 'Hard deposits in kidneys',
    causes: ['Dehydration', 'High sodium diet', 'Obesity', 'Family history'],
    remedies: [
      '💧 Drink 10-12 glasses of water daily',
      '🍋 Lemon juice with water',
      '🌿 Basil (tulsi) juice',
      '🍎 Apple cider vinegar',
      '🥩 Coconut water',
      '🍉 Watermelon juice',
      '🌿 Pomegranate juice',
      '🌰 Kidney bean broth',
      '🚫 Reduce salt and animal protein',
      '💊 Follow prescribed treatment'
    ],
    prevention: ['Stay hydrated', 'Reduce sodium', 'Limit oxalate foods', 'Maintain healthy weight'],
    whenToSeeDoctor: 'Severe pain, blood in urine, fever, or vomiting'
  },
  varicoseveins: {
    description: 'Enlarged, twisted veins',
    causes: ['Age', 'Pregnancy', 'Obesity', 'Prolonged standing'],
    remedies: [
      '🧄 Garlic - improves circulation',
      '🌶️ Cayenne pepper in food',
      '🌿 Ginger tea',
      '🥩 Coconut oil massage',
      '🦵 Elevate legs regularly',
      '🧦 Compression stockings',
      '🚶 Regular walking and exercise',
      '🧘 Yoga poses to improve circulation',
      '🚫 Avoid prolonged standing/sitting',
      '⚖️ Maintain healthy weight'
    ],
    prevention: ['Regular exercise', 'Maintain healthy weight', 'Avoid prolonged standing', 'Elevate legs'],
    whenToSeeDoctor: 'If pain, swelling, or skin changes occur'
  },
  osteoporosis: {
    description: 'Weak and brittle bones',
    causes: ['Age', 'Hormonal changes', 'Calcium deficiency', 'Lack of exercise'],
    remedies: [
      '🥛 Calcium-rich foods - milk, yogurt, cheese',
      '☀️ Vitamin D - sunlight exposure',
      '🥬 Green leafy vegetables',
      '🐟 Fatty fish for vitamin D',
      '🌰 Almonds and sesame seeds',
      '🏋️ Weight-bearing exercises',
      '🚶 Walking and jogging',
      '🧘 Yoga for bone strength',
      '🚭 Avoid smoking and excessive alcohol',
      '💊 Calcium and vitamin D supplements'
    ],
    prevention: ['Calcium and vitamin D intake', 'Regular exercise', 'Avoid smoking', 'Limit alcohol'],
    whenToSeeDoctor: 'For bone density testing and treatment'
  },
  menopause: {
    description: 'End of menstrual cycles',
    causes: ['Natural aging', 'Hormonal changes', 'Ovary removal', 'Chemotherapy'],
    remedies: [
      '🌿 Shatavari powder - hormonal balance',
      '🌿 Ashwagandha for stress and hormones',
      '🌿 Black cohosh supplement',
      '🥜 Flaxseeds - natural estrogen',
      '🌿 Red clover tea',
      '🥗 Balanced diet with soy products',
      '🏃 Regular exercise',
      '🧘 Yoga and meditation',
      '😴 Maintain sleep routine',
      '💧 Stay hydrated'
    ],
    prevention: ['Healthy lifestyle', 'Regular exercise', 'Balanced diet', 'Stress management'],
    whenToSeeDoctor: 'For severe symptoms or hormone therapy'
  },
  pcos: {
    description: 'Polycystic ovary syndrome - hormonal disorder',
    causes: ['Insulin resistance', 'Genetics', 'Inflammation', 'Hormonal imbalance'],
    remedies: [
      '🌿 Fenugreek seeds - soak overnight',
      '🌿 Cinnamon powder in warm water',
      '🍵 Spearmint tea twice daily',
      '🌿 Shatavari powder',
      '🌿 Ashwagandha for hormone balance',
      '🥗 Low glycemic index diet',
      '⚖️ Maintain healthy weight',
      '🏃 Regular exercise - 30 min daily',
      '🧘 Stress management',
      '💊 Follow prescribed medications'
    ],
    prevention: ['Healthy weight', 'Regular exercise', 'Balanced diet', 'Stress management'],
    whenToSeeDoctor: 'For diagnosis and ongoing management'
  },
  ibs: {
    description: 'Irritable bowel syndrome',
    causes: ['Stress', 'Food sensitivities', 'Gut bacteria imbalance', 'Hormones'],
    remedies: [
      '🌿 Peppermint tea - soothes digestive tract',
      '🌿 Ginger tea',
      '🌿 Fennel seeds after meals',
      '🌿 Chamomile tea',
      '🍚 FODMAP diet',
      '🥗 High fiber foods gradually',
      '💧 Stay hydrated',
      '🧘 Stress reduction techniques',
      '😴 Regular sleep schedule',
      '📝 Keep food diary to identify triggers'
    ],
    prevention: ['Avoid trigger foods', 'Manage stress', 'Regular meals', 'Exercise regularly'],
    whenToSeeDoctor: 'If symptoms significantly impact daily life'
  },
  hairloss: {
    description: 'Excessive hair fall or baldness',
    causes: ['Genetics', 'Hormonal changes', 'Stress', 'Nutritional deficiency'],
    remedies: [
      '🥩 Coconut oil massage - warm oil, leave overnight',
      '🌿 Curry leaves and coconut oil',
      '🧅 Onion juice on scalp',
      '🌿 Aloe vera gel on scalp',
      '🥚 Egg mask for protein',
      '🌿 Fenugreek paste',
      '🧄 Garlic oil massage',
      '🌿 Amla (Indian gooseberry) powder',
      '🥗 Protein-rich diet',
      '💊 Biotin and iron supplements if deficient'
    ],
    prevention: ['Gentle hair care', 'Balanced diet', 'Manage stress', 'Avoid harsh chemicals'],
    whenToSeeDoctor: 'If sudden or severe hair loss'
  },
  dandruff: {
    description: 'Flaky scalp condition',
    causes: ['Dry skin', 'Fungal infection', 'Product buildup', 'Seborrheic dermatitis'],
    remedies: [
      '🌿 Neem leaves paste on scalp',
      '🥩 Coconut oil with lemon juice',
      '🍵 Tea tree oil (diluted) massage',
      '🌿 Aloe vera gel application',
      '🧂 Apple cider vinegar rinse',
      '🥚 Egg yolk and lemon mask',
      '🌿 Fenugreek paste',
      '🧄 Garlic and honey paste',
      '🧴 Anti-dandruff shampoo',
      '💧 Stay hydrated'
    ],
    prevention: ['Regular hair washing', 'Avoid harsh products', 'Manage stress', 'Balanced diet'],
    whenToSeeDoctor: 'If dandruff persists despite treatment'
  },
  tonsillitis: {
    description: 'Inflammation of tonsils',
    causes: ['Viral infection', 'Bacterial infection', 'Strep throat'],
    remedies: [
      '🧂 Gargle with warm salt water',
      '🍯 Honey with warm water',
      '🌿 Turmeric milk before bed',
      '🌿 Ginger and honey tea',
      '🍋 Lemon and honey in warm water',
      '🧄 Garlic - natural antibiotic',
      '🧊 Cold foods to soothe throat',
      '💧 Stay well hydrated',
      '😴 Get plenty of rest',
      '💊 Antibiotics if bacterial'
    ],
    prevention: ['Good hygiene', 'Avoid infected people', 'Boost immunity', 'Gargle regularly'],
    whenToSeeDoctor: 'Difficulty breathing, swallowing, or high fever'
  },
  chickenpox: {
    description: 'Viral infection causing itchy rash',
    causes: ['Varicella-zoster virus'],
    remedies: [
      '🌿 Neem leaves bath - boil leaves, add to bath water',
      '🌿 Aloe vera gel on rashes',
      '🍯 Honey on rashes for healing',
      '🛁 Oatmeal bath for itching',
      '🥩 Coconut water for hydration',
      '🌿 Turmeric and sandalwood paste',
      '🧴 Calamine lotion',
      '🚫 Avoid scratching',
      '😴 Rest and isolation',
      '💊 Antihistamines for itching'
    ],
    prevention: ['Vaccination', 'Avoid infected persons', 'Good hygiene'],
    whenToSeeDoctor: 'For infants, adults, or immunocompromised individuals'
  },
  measles: {
    description: 'Contagious viral infection with rash',
    causes: ['Measles virus - highly contagious'],
    remedies: [
      '🥩 Coconut water for hydration',
      '🌿 Turmeric powder in milk',
      '🌿 Neem leaves paste',
      '🍯 Honey with warm water',
      '🧄 Garlic with honey',
      '💧 Plenty of fluids',
      '😴 Complete bed rest',
      '🌑 Dim lighting to protect eyes',
      '🍊 Vitamin C rich foods',
      '🏠 Isolation to prevent spread'
    ],
    prevention: ['MMR vaccination', 'Avoid infected persons', 'Boost immunity'],
    whenToSeeDoctor: 'Immediately for proper care and monitoring'
  },
  mumps: {
    description: 'Viral infection affecting salivary glands',
    causes: ['Mumps virus'],
    remedies: [
      '♨️ Warm compress on swollen areas',
      '🧂 Gargle with warm salt water',
      '🌿 Turmeric paste externally on swelling',
      '🌿 Ginger tea',
      '🥤 Soft, liquid diet',
      '💧 Plenty of fluids',
      '😴 Bed rest',
      '🚫 Avoid acidic foods',
      '💊 Pain relievers as needed',
      '🏠 Isolation'
    ],
    prevention: ['MMR vaccination', 'Avoid infected persons', 'Good hygiene'],
    whenToSeeDoctor: 'For complications like testicular swelling or severe headache'
  },
  jaundice: {
    description: 'Yellow discoloration of skin and eyes',
    causes: ['Liver problems', 'Hepatitis', 'Bile duct obstruction'],
    remedies: [
      '🍋 Lemon water throughout the day',
      '🥤 Sugarcane juice',
      '🍅 Tomato juice in morning',
      '🥕 Carrot and spinach juice',
      '🌿 Turmeric water',
      '🍃 Papaya leaf juice',
      '🍌 Radish and radish leaves juice',
      '🥗 Light, easily digestible food',
      '💧 Stay well hydrated',
      '😴 Adequate rest'
    ],
    prevention: ['Avoid contaminated food/water', 'Hepatitis vaccination', 'Limit alcohol', 'Hygiene'],
    whenToSeeDoctor: 'Immediately for diagnosis and treatment'
  },
  hepatitis: {
    description: 'Liver inflammation',
    causes: ['Viral infection', 'Alcohol', 'Toxins', 'Autoimmune'],
    remedies: [
      '🌿 Turmeric milk daily',
      '🍋 Lemon water',
      '🌿 Milk thistle supplement',
      '🌿 Amla juice',
      '🥤 Sugarcane juice',
      '🍵 Green tea',
      '🥗 Light, nutritious diet',
      '💧 Plenty of fluids',
      '🚫 Avoid alcohol completely',
      '💊 Follow prescribed treatment'
    ],
    prevention: ['Vaccination', 'Safe food/water', 'Avoid sharing needles', 'Limit alcohol'],
    whenToSeeDoctor: 'Immediately for proper diagnosis and treatment'
  },
  pneumonia: {
    description: 'Lung infection causing inflammation',
    causes: ['Bacteria', 'Viruses', 'Fungi'],
    remedies: [
      '🧄 Garlic tea - natural antibiotic',
      '🌿 Ginger tea with honey',
      '🌿 Turmeric milk',
      '🧂 Steam inhalation',
      '🍯 Honey with warm water',
      '🌿 Tulsi leaves tea',
      '🥤 Warm fluids',
      '😴 Complete rest',
      '💧 Stay hydrated',
      '💊 Antibiotics as prescribed'
    ],
    prevention: ['Vaccination', 'Good hygiene', 'Avoid smoking', 'Boost immunity'],
    whenToSeeDoctor: 'Immediately - requires medical attention'
  },
  tuberculosis: {
    description: 'Bacterial infection primarily affecting lungs',
    causes: ['Mycobacterium tuberculosis'],
    remedies: [
      '🧄 Garlic daily - natural antibiotic',
      '🍌 Banana with honey',
      '🥛 Milk with turmeric and black pepper',
      '🍊 Orange juice - vitamin C',
      '🌿 Amla for immunity',
      '🥗 Nutritious, protein-rich diet',
      '☀️ Sunlight exposure',
      '😴 Adequate rest',
      '💊 Complete antibiotic course (6-9 months)',
      '😷 Wear mask to prevent spread'
    ],
    prevention: ['BCG vaccination', 'Avoid infected persons', 'Good nutrition', 'Good ventilation'],
    whenToSeeDoctor: 'Immediately - requires medical supervision'
  },
  malaria: {
    description: 'Mosquito-borne parasitic infection',
    causes: ['Plasmodium parasite via mosquito bite'],
    remedies: [
      '🌿 Tulsi leaves - 10-15 daily',
      '🌿 Ginger tea',
      '🌿 Cinnamon powder in water',
      '🌿 Fenugreek seeds water',
      '🍊 Citrus fruits for vitamin C',
      '💧 Plenty of fluids',
      '😴 Complete rest',
      '💊 Anti-malarial medication',
      '🧴 Continue using mosquito repellent',
      '🩺 Regular monitoring'
    ],
    prevention: ['Mosquito nets', 'Repellents', 'Avoid stagnant water', 'Prophylactic medication'],
    whenToSeeDoctor: 'Immediately if fever with chills - life-threatening'
  },
  dengue: {
    description: 'Mosquito-borne viral infection',
    causes: ['Dengue virus via Aedes mosquito'],
    remedies: [
      '🍃 Papaya leaf juice - increases platelet count',
      '🥤 Pomegranate juice',
      '🥩 Coconut water',
      '🌿 Tulsi leaves tea',
      '🍊 Vitamin C rich foods',
      '💧 Plenty of fluids - prevent dehydration',
      '🍲 Light, nutritious food',
      '😴 Complete bed rest',
      '🩺 Regular platelet monitoring',
      '💊 Avoid aspirin and NSAIDs'
    ],
    prevention: ['Mosquito nets', 'Repellents', 'Remove stagnant water', 'Protective clothing'],
    whenToSeeDoctor: 'Immediately - requires close monitoring'
  },
};

const getRemedy = async (req, res) => {
  try {
    const { symptom } = req.body;
    if (!symptom) return res.status(400).json({ message: 'Symptom required' });
    
    const lower = symptom.toLowerCase().trim();
    let match = null;
    let key = null;
    
    // Symptom/disease keyword mappings for better matching
    const keywordMap = {
      'headache': ['headache', 'head pain', 'head ache'],
      'fever': ['fever', 'high temperature', 'pyrexia'],
      'cough': ['cough', 'coughing'],
      'cold': ['cold', 'common cold', 'runny nose', 'nasal congestion'],
      'stomach': ['stomach pain', 'stomach ache', 'abdominal pain', 'belly pain', 'tummy ache'],
      'nausea': ['nausea', 'vomiting', 'feel sick', 'nauseous'],
      'diarrhea': ['diarrhea', 'loose motion', 'loose stool', 'diarrhoea'],
      'constipation': ['constipation', 'cant poop', 'difficulty passing stool'],
      'backpain': ['back pain', 'backache', 'lower back pain'],
      'insomnia': ['insomnia', 'cant sleep', 'sleep problem', 'sleeplessness'],
      'anxiety': ['anxiety', 'anxious', 'panic', 'worried'],
      'depression': ['depression', 'depressed', 'sad', 'hopeless'],
      'diabetes': ['diabetes', 'high blood sugar', 'diabetic'],
      'asthma': ['asthma', 'breathing problem', 'wheezing'],
      'arthritis': ['arthritis', 'joint pain', 'joint ache'],
      'migraine': ['migraine', 'severe headache'],
      'allergies': ['allergy', 'allergies', 'allergic'],
      'acne': ['acne', 'pimple', 'pimples', 'spots'],
      'hypertension': ['hypertension', 'high blood pressure', 'bp high'],
      'obesity': ['obesity', 'overweight', 'excess weight'],
      'thyroid': ['thyroid', 'thyroid problem'],
      'anemia': ['anemia', 'anaemia', 'low blood', 'iron deficiency'],
      'gastritis': ['gastritis', 'stomach inflammation'],
      'eczema': ['eczema', 'skin rash', 'itchy skin'],
      'bronchitis': ['bronchitis', 'chest infection'],
      'sinusitis': ['sinusitis', 'sinus infection', 'sinus pain'],
      'uti': ['uti', 'urinary tract infection', 'urine infection', 'burning urination'],
      'psoriasis': ['psoriasis', 'scaly skin'],
      'gout': ['gout', 'uric acid'],
      'kidneystone': ['kidney stone', 'renal stone', 'stone in kidney'],
      'varicoseveins': ['varicose veins', 'swollen veins'],
      'osteoporosis': ['osteoporosis', 'weak bones', 'brittle bones'],
      'menopause': ['menopause', 'hot flashes', 'menstrual cessation'],
      'pcos': ['pcos', 'pcod', 'polycystic ovary'],
      'ibs': ['ibs', 'irritable bowel', 'irritable bowel syndrome'],
      'hairloss': ['hair loss', 'hair fall', 'baldness', 'losing hair'],
      'dandruff': ['dandruff', 'flaky scalp'],
      'tonsillitis': ['tonsillitis', 'sore throat', 'throat infection'],
      'chickenpox': ['chickenpox', 'chicken pox'],
      'measles': ['measles'],
      'mumps': ['mumps', 'swollen salivary glands'],
      'jaundice': ['jaundice', 'yellow eyes', 'yellow skin'],
      'hepatitis': ['hepatitis', 'liver infection'],
      'pneumonia': ['pneumonia', 'lung infection'],
      'tuberculosis': ['tuberculosis', 'tb', 'lung tb'],
      'malaria': ['malaria', 'malaria fever'],
      'dengue': ['dengue', 'dengue fever', 'breakbone fever']
    };
    
    // Try to find a match using keyword mappings
    for (const [diseaseKey, keywords] of Object.entries(keywordMap)) {
      for (const keyword of keywords) {
        if (lower.includes(keyword)) {
          match = remedyDatabase[diseaseKey];
          key = diseaseKey;
          break;
        }
      }
      if (match) break;
    }
    
    // If no match found via keywords, try direct key matching
    if (!match) {
      for (const [k, v] of Object.entries(remedyDatabase)) {
        if (lower.includes(k)) { 
          match = v; 
          key = k; 
          break; 
        }
      }
    }
    
    let remedy = '';
    if (match) {
      remedy = '**' + key.toUpperCase() + '**\n\n' + match.description + '\n\n';
      remedy += '**Common Causes:**\n' + match.causes.map((c,i) => (i+1) + '. ' + c).join('\n') + '\n\n';
      remedy += '**Remedies:**\n' + match.remedies.map((r,i) => (i+1) + '. ' + r).join('\n') + '\n\n';
      remedy += '**Prevention:**\n' + match.prevention.map(p => '• ' + p).join('\n') + '\n\n';
      remedy += '**When to See a Doctor:** ' + match.whenToSeeDoctor + '\n\n';
      remedy += '⚠️ **Disclaimer:** This information is for educational purposes only. Please consult a qualified healthcare professional for proper diagnosis and treatment.';
    } else {
      remedy = 'I understand you\'re asking about "' + symptom + '".\n\n';
      remedy += 'I couldn\'t find specific information about that condition in my database. Here\'s some general health advice:\n\n';
      remedy += '• Get adequate rest\n';
      remedy += '• Stay well hydrated (8-10 glasses of water daily)\n';
      remedy += '• Eat a balanced, nutritious diet\n';
      remedy += '• Get 7-8 hours of quality sleep\n';
      remedy += '• Manage stress through meditation or yoga\n';
      remedy += '• Maintain good hygiene\n\n';
      remedy += '**⚠️ Important:** If your symptoms are severe, persistent, or worsening, please seek immediate medical attention from a qualified healthcare professional.';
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
