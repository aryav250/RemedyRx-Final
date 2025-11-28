const OpenAI = require('openai');
require('dotenv').config();

console.log('Testing OpenAI API Key...\n');
console.log('API Key from .env:', process.env.OPENAI_API_KEY ? 'Found' : 'Not found');
console.log('API Key length:', process.env.OPENAI_API_KEY?.length || 0);
console.log('API Key starts with:', process.env.OPENAI_API_KEY?.substring(0, 10));

// Check for special characters
const hasSpecialChars = /[^\x00-\x7F]/.test(process.env.OPENAI_API_KEY);
console.log('Has special characters:', hasSpecialChars ? 'YES - THIS IS THE PROBLEM!' : 'No');

if (hasSpecialChars) {
  console.log('\n❌ ERROR: Your API key contains special characters!');
  console.log('Please copy the API key again from OpenAI and paste it carefully.');
  console.log('Make sure there are NO line breaks or special dashes.\n');
  process.exit(1);
}

async function testOpenAI() {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    console.log('\nSending test request to OpenAI...\n');

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: "Say 'Hello! The API key is working!' in one sentence."
        }
      ],
      max_tokens: 50
    });

    console.log('✅ SUCCESS! OpenAI responded:\n');
    console.log(completion.choices[0].message.content);
    console.log('\nYour API is working correctly! 🎉\n');

  } catch (error) {
    console.log('❌ ERROR:', error.message);
    
    if (error.status === 401) {
      console.log('\nThe API key is invalid. Please check:');
      console.log('1. Did you copy the entire key?');
      console.log('2. Did you add a payment method to OpenAI?');
      console.log('3. Is the key still active in your OpenAI dashboard?');
    }
  }
}

testOpenAI();
