# OpenAI API Integration Setup Guide

## ✅ What Has Been Implemented

Your RemedyRX application now has AI-powered natural remedy recommendations using OpenAI's GPT-3.5-turbo model!

### New Features:
- **AI Remedy Endpoint**: Get personalized natural remedies based on symptoms
- **Conversation History**: Support for follow-up questions with context
- **Error Handling**: Proper handling of API errors and rate limits

---

## 🔑 How to Get Your OpenAI API Key

### Step 1: Create an OpenAI Account
1. Go to [https://platform.openai.com/signup](https://platform.openai.com/signup)
2. Sign up with your email, Google account, or Microsoft account
3. Verify your email address if required

### Step 2: Add Payment Method (Required for API Access)
1. Go to [https://platform.openai.com/account/billing/overview](https://platform.openai.com/account/billing/overview)
2. Click "Add payment method"
3. Add a credit card
4. Set a usage limit (recommended: start with $5-10/month)

### Step 3: Generate API Key
1. Go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Click "Create new secret key"
3. Give it a name like "RemedyRX"
4. **IMPORTANT**: Copy the key immediately - you won't be able to see it again!
5. The key will look something like: `sk-proj-xxxxxxxxxxxxxxxxxxxxx`

### Step 4: Add API Key to Your Project
1. Open the `.env` file in your project folder
2. Find the line: `OPENAI_API_KEY=your_openai_api_key_here`
3. Replace `your_openai_api_key_here` with your actual API key
4. Save the file

**Example:**
```
OPENAI_API_KEY=sk-proj-abc123def456ghi789...
```

---

## 🚀 How to Use the AI Remedy API

### Endpoint 1: Get AI Remedy (Basic)

**URL**: `POST http://localhost:3002/api/ai-remedy`

**Request Body**:
```json
{
  "symptoms": "I have a headache and feel tired"
}
```

**Response**:
```json
{
  "symptoms": "I have a headache and feel tired",
  "remedy": "## Possible Causes\n\nHeadaches and fatigue can be caused by...\n\n## Natural Remedies\n\n1. 🌿 Ginger tea...",
  "source": "AI-powered natural remedies",
  "timestamp": "2025-11-09T13:53:39.000Z"
}
```

### Endpoint 2: AI Remedy with Chat History

**URL**: `POST http://localhost:3002/api/ai-remedy/chat`

**Request Body**:
```json
{
  "symptoms": "Yes, I also have nausea",
  "conversationHistory": [
    {
      "role": "user",
      "content": "I have a headache and feel tired"
    },
    {
      "role": "assistant",
      "content": "Here are some remedies..."
    }
  ]
}
```

---

## 💻 Testing the API

### Using cURL (Command Line):
```bash
curl -X POST http://localhost:3002/api/ai-remedy \
  -H "Content-Type: application/json" \
  -d "{\"symptoms\": \"I have a cough and sore throat\"}"
```

### Using JavaScript (Frontend):
```javascript
async function getAIRemedy(symptoms) {
  const response = await fetch('http://localhost:3002/api/ai-remedy', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ symptoms })
  });
  
  const data = await response.json();
  return data;
}

// Usage
getAIRemedy('I have a headache and fever')
  .then(result => console.log(result.remedy));
```

### Using Postman:
1. Open Postman
2. Create a new POST request
3. URL: `http://localhost:3002/api/ai-remedy`
4. Headers: Add `Content-Type: application/json`
5. Body: Select "raw" and "JSON", then paste:
   ```json
   {
     "symptoms": "I have stomach pain and bloating"
   }
   ```
6. Click "Send"

---

## 💰 Pricing Information

OpenAI charges based on tokens (pieces of text):

- **GPT-3.5-turbo**: ~$0.002 per 1000 tokens
- **Average request**: ~500-1000 tokens (input + output)
- **Cost per request**: ~$0.001-0.002 (about 0.1-0.2 cents)

**Example**: 1000 remedy requests ≈ $1-2

You can monitor usage at: [https://platform.openai.com/usage](https://platform.openai.com/usage)

---

## 🛡️ Security Best Practices

1. **Never commit your API key to Git**
   - The `.env` file should be in `.gitignore`
   - Never share your API key publicly

2. **Set usage limits**
   - Set a monthly spending limit in OpenAI dashboard
   - Monitor your usage regularly

3. **Rotate keys periodically**
   - Generate a new key every few months
   - Delete old keys from OpenAI dashboard

---

## 🐛 Troubleshooting

### Error: "OpenAI API key not configured"
- Check that you've added the API key to `.env`
- Make sure there are no extra spaces
- Restart your server after updating `.env`

### Error: "Invalid OpenAI API key"
- Verify your API key is correct
- Make sure you copied the entire key
- Generate a new key if needed

### Error: "Rate limit exceeded"
- You've made too many requests
- Wait a few minutes before trying again
- Consider upgrading your OpenAI plan

### Error: "Insufficient quota"
- Add a payment method to your OpenAI account
- Add credit to your account
- Check your billing settings

---

## 📚 Additional Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [OpenAI Pricing](https://openai.com/pricing)
- [OpenAI Community Forum](https://community.openai.com/)

---

## 🎯 Next Steps

1. Get your OpenAI API key (follow steps above)
2. Add it to your `.env` file
3. Restart your server: `npm start`
4. Test the API with Postman or cURL
5. Integrate into your frontend application

Need help? Check the troubleshooting section or contact support!
