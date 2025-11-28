# RemedyRX API Documentation

## Base URL
```
http://localhost:3002
```

## Authentication
Most endpoints require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_token>
```

---

## 📋 API Endpoints

### 🔐 Authentication Endpoints

#### 1. Register User
**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890",
  "dateOfBirth": "1990-01-01",
  "gender": "Male"
}
```

**Response (201):**
```json
{
  "message": "User created successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "dateOfBirth": "1990-01-01",
    "gender": "Male",
    "role": "user"
  }
}
```

---

#### 2. Login User
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "admin@remedyrx.com",
  "password": "admin123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "firstName": "Admin",
    "lastName": "User",
    "email": "admin@remedyrx.com",
    "phone": "1234567890",
    "gender": "Other",
    "address": {
      "street": "",
      "city": "",
      "state": "",
      "zipCode": "",
      "country": ""
    },
    "medicalHistory": {
      "bloodGroup": "",
      "allergies": [],
      "chronicConditions": [],
      "medications": [],
      "emergencyContact": {
        "name": "",
        "phone": "",
        "relationship": ""
      }
    },
    "role": "admin"
  }
}
```

---

#### 3. Get User Profile
**Endpoint:** `GET /api/auth/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": "user_id",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "dateOfBirth": "1990-01-01",
  "gender": "Male",
  "address": { ... },
  "medicalHistory": { ... },
  "role": "user",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

#### 4. Update User Profile
**Endpoint:** `PUT /api/auth/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "9876543210",
  "dateOfBirth": "1990-01-01",
  "gender": "Male",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "medicalHistory": {
    "bloodGroup": "A+",
    "allergies": ["Peanuts"],
    "chronicConditions": ["Asthma"],
    "medications": ["Inhaler"],
    "emergencyContact": {
      "name": "Jane Doe",
      "phone": "1234567890",
      "relationship": "Sister"
    }
  }
}
```

**Response (200):**
```json
{
  "message": "Profile updated successfully",
  "user": { ... }
}
```

---

#### 5. Get All Users (Admin Only)
**Endpoint:** `GET /api/auth/users`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "count": 5,
  "users": [
    {
      "id": "user_id",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    ...
  ]
}
```

---

#### 6. Delete User (Admin Only)
**Endpoint:** `DELETE /api/auth/users/:id`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "message": "User deleted successfully"
}
```

---

### 🩺 Symptom/Chatbot Endpoints

#### 7. Get Remedy for Symptom
**Endpoint:** `POST /api/symptoms/remedy`

**Request Body:**
```json
{
  "symptom": "headache"
}
```

**Response (200):**
```json
{
  "symptom": "Headache",
  "description": "Pain in the head or upper neck",
  "remedies": [
    "Rest in a quiet, dark room",
    "Apply a cold compress to your forehead",
    "Stay hydrated",
    "Consider over-the-counter pain relievers"
  ]
}
```

---

#### 8. Get All Symptoms
**Endpoint:** `GET /api/symptoms`

**Response (200):**
```json
[
  {
    "id": "symptom_id",
    "name": "Headache",
    "description": "Pain in the head or upper neck",
    "remedies": [...]
  },
  ...
]
```

---

#### 9. Get Symptom by ID
**Endpoint:** `GET /api/symptoms/:id`

**Response (200):**
```json
{
  "id": "symptom_id",
  "name": "Headache",
  "description": "Pain in the head or upper neck",
  "remedies": [...]
}
```

---

### 👨‍⚕️ Doctor Endpoints

#### 10. Get All Doctors
**Endpoint:** `GET /api/doctors`

**Response (200):**
```json
[
  {
    "id": "doctor_id",
    "name": "Dr. Sarah Johnson",
    "specialty": "Ayurvedic Medicine",
    "experience": 15,
    "rating": 4.5,
    "image": "/doctors/doctor1.jpg"
  },
  ...
]
```

---

#### 11. Get Doctor by ID
**Endpoint:** `GET /api/doctors/:id`

**Response (200):**
```json
{
  "id": "doctor_id",
  "name": "Dr. Sarah Johnson",
  "specialty": "Ayurvedic Medicine",
  "experience": 15,
  "rating": 4.5,
  "image": "/doctors/doctor1.jpg"
}
```

---

## 🔑 Default Admin Credentials

```
Email: admin@remedyrx.com
Password: admin123
```

**Important:** Change these credentials in production!

---

## 🧪 Testing with cURL

### Test Login
```bash
curl -X POST http://localhost:3002/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@remedyrx.com",
    "password": "admin123"
  }'
```

### Test Get Profile (with token)
```bash
curl -X GET http://localhost:3002/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Test Get All Doctors
```bash
curl -X GET http://localhost:3002/api/doctors
```

### Test Chatbot Remedy
```bash
curl -X POST http://localhost:3002/api/symptoms/remedy \
  -H "Content-Type: application/json" \
  -d '{
    "symptom": "fever"
  }'
```

---

## 🧪 Testing with PowerShell

### Test Login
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

### Test Get Profile (with token)
```powershell
$token = "YOUR_TOKEN_HERE"
$headers = @{
    Authorization = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:3002/api/auth/profile" `
  -Method GET `
  -Headers $headers
```

---

## ⚠️ Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid credentials"
}
```

### 401 Unauthorized
```json
{
  "message": "No token, authorization denied"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied. Admin only."
}
```

### 404 Not Found
```json
{
  "message": "User not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error. Please try again later.",
  "error": "error_details"
}
```

---

## 📱 Frontend Integration

The frontend (index.html) is already configured to use these endpoints. The application stores the JWT token in localStorage and includes it in all authenticated requests.

**Token Storage:**
```javascript
localStorage.setItem('token', token);
```

**Include Token in Requests:**
```javascript
fetch('/api/auth/profile', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
})
```

---

## 🔒 Security Notes

1. **JWT Token:** Valid for 24 hours
2. **Password Hashing:** Uses bcrypt with 10 salt rounds
3. **Admin Access:** Only users with `role: "admin"` can access admin endpoints
4. **CORS:** Enabled for all origins (configure for production)

---

## 📊 Database Collections

### Users Collection
- firstName, lastName, email (unique), password (hashed)
- phone, dateOfBirth, gender
- address (street, city, state, zipCode, country)
- medicalHistory (bloodGroup, allergies, chronicConditions, medications, emergencyContact)
- role (user/admin), createdAt, updatedAt

### Doctors Collection
- name, specialty, experience, rating, image

### Symptoms Collection
- name, description, remedies (array)

---

## 🚀 Quick Start

1. **Start MongoDB:**
   ```bash
   net start MongoDB
   ```

2. **Create Admin User:**
   ```bash
   node createAdmin.js
   ```

3. **Start Server:**
   ```bash
   npm start
   ```

4. **Access Application:**
   ```
   http://localhost:3002
   ```

---

For more information, see README.md
