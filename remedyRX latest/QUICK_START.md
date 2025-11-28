# RemedyRX - Quick Start Guide

## ✅ Everything is Set Up!

Your RemedyRX application is **ready to use** with:
- ✅ MongoDB database running
- ✅ Admin user created and verified
- ✅ All API endpoints working
- ✅ Server started and listening on port 3002

---

## 🔑 Admin Login Credentials

```
Email: admin@remedyrx.com
Password: admin123
```

**✅ Login has been tested and is working perfectly!**

---

## 🚀 How to Start the Application

### Step 1: Ensure MongoDB is Running
```powershell
Get-Service MongoDB
```
If not running:
```powershell
net start MongoDB
```

### Step 2: Start the Server
```powershell
cd "C:\Users\HP\OneDrive\Desktop\remedyRX latest (2)\remedyRX latest"
npm start
```

### Step 3: Access the Application
Open your browser and go to:
```
http://localhost:3002
```

---

## 📋 What's Available

### 1. **User Features**
- Sign up and login
- View and update profile
- Use AI chatbot for health queries with **Natural & Ayurvedic remedies** 🌿
  - Tulsi, Garlic, Ginger, Turmeric remedies
  - Traditional Indian home remedies
  - Natural ingredients for 18+ conditions
- Browse doctors

### 2. **Admin Features** (after logging in with admin credentials)
- View all users
- See user statistics
- Delete users
- Access admin dashboard

---

## 🗄️ Database Information

**Database:** `remedyrx`

**Collections:**
1. **users** - All user accounts (including admin)
2. **doctors** - Doctor profiles (auto-seeded)
3. **symptoms** - Health conditions and remedies (auto-seeded)

### View Database Data
```powershell
# Connect to MongoDB shell
mongosh

# Use the database
use remedyrx

# View all users
db.users.find().pretty()

# View all doctors
db.doctors.find().pretty()

# View all symptoms
db.symptoms.find().pretty()
```

---

## 🔧 API Endpoints Overview

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile (auth required)
- `PUT /api/auth/profile` - Update profile (auth required)
- `GET /api/auth/users` - Get all users (admin only)
- `DELETE /api/auth/users/:id` - Delete user (admin only)

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID

### Symptoms/Chatbot
- `POST /api/symptoms/remedy` - Get remedy for symptom
- `GET /api/symptoms` - Get all symptoms
- `GET /api/symptoms/:id` - Get symptom by ID

**For detailed API documentation, see:** `API_DOCUMENTATION.md`

---

## 🧪 Test the Admin Login

### Using PowerShell:
```powershell
$body = @{
    email = "admin@remedyrx.com"
    password = "admin123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3002/api/auth/login" `
  -Method POST `
  -ContentType "application/json" `
  -Body $body
```

### Expected Response:
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "firstName": "Admin",
    "lastName": "User",
    "email": "admin@remedyrx.com",
    "role": "admin"
  }
}
```

---

## 🎯 How to Login on the Website

1. Open `http://localhost:3002` in your browser
2. Click **"Sign In"** button
3. Enter credentials:
   - Email: `admin@remedyrx.com`
   - Password: `admin123`
4. Click **"Login"**
5. You'll see **"Admin Dashboard"** link in the navigation menu

---

## 🛠️ Troubleshooting

### Issue: Can't access the website
**Solution:** Make sure the server is running
```powershell
npm start
```

### Issue: Login not working
**Solution:** Recreate admin user
```powershell
node createAdmin.js
```

### Issue: MongoDB connection error
**Solution:** Start MongoDB
```powershell
net start MongoDB
```

### Issue: Port 3002 already in use
**Solution:** Stop the existing process
```powershell
Get-Process -Name node | Stop-Process -Force
```

---

## 📊 Project Structure

```
remedyRX latest/
├── controllers/          # Business logic
│   ├── authController.js
│   ├── doctorController.js
│   └── symptomController.js
├── models/              # Database schemas
│   ├── User.js
│   ├── Doctor.js
│   └── Symptom.js
├── routes/              # API routes
│   ├── authRoutes.js
│   ├── doctorRoutes.js
│   └── symptomRoutes.js
├── middleware/          # Authentication
│   └── authMiddleware.js
├── doctors/            # Doctor images
├── server.js           # Main server file
├── index.html          # Frontend
├── script.js           # Frontend JavaScript
├── styles.css          # Styling
├── createAdmin.js      # Admin creation script
├── .env               # Environment variables
└── package.json        # Dependencies
```

---

## 🔐 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT authentication (24-hour expiry)
- ✅ Admin role-based access control
- ✅ Protected routes with middleware
- ✅ Email validation
- ✅ Password strength requirements (min 6 characters)

---

## 📝 Next Steps

1. **Start the server** (if not already running)
2. **Open the application** in your browser
3. **Login as admin** with the provided credentials
4. **Explore the features**:
   - Test the chatbot
   - Browse doctors
   - View admin dashboard
   - Create regular user accounts

---

## 🌿 Natural & Ayurvedic Remedies

The chatbot now includes comprehensive natural remedies featuring:
- **Tulsi** (तुलसी - Holy Basil)
- **Garlic** (लहसुन)
- **Ginger** (अदरक)
- **Turmeric** (हल्दी)
- **Ajwain, Jeera, Neem, Ashwagandha** and more!

**Examples:**
- "I have a cough" → Get honey, tulsi, ginger remedies
- "fever remedy" → Get natural cooling remedies
- "stomach ache" → Get ajwain, jeera water remedies

📚 **For complete guide:** See `NATURAL_REMEDIES_GUIDE.md`

---

## 📞 Need Help?

- **Natural Remedies Guide:** See `NATURAL_REMEDIES_GUIDE.md`
- **Detailed API Docs:** See `API_DOCUMENTATION.md`
- **Full Documentation:** See `README.md`
- **Server Logs:** Check the terminal where `npm start` is running

---

**🎉 Your RemedyRX application is ready to use!**

Everything has been tested and verified:
- ✅ Database is working
- ✅ Admin login is working
- ✅ All API endpoints are functional
- ✅ Server is running on port 3002

Just open `http://localhost:3002` and start using the app!
