# 🔐 JWT Authentication API

A simple REST API built with **Node.js** and **Express** that implements authentication and role-based authorization using JWT.

---

## 🚀 Features

* User registration
* User login
* JWT authentication
* Role-based access control (admin / standard)
* Protected routes
* Environment variables with dotenv

---

## 🛠 Technologies

* Node.js
* Express
* JSON Web Token (jsonwebtoken)
* dotenv

---

## 📁 Project Structure

```
src/
│
├── controllers/
│   └── authController.js
│
├── middlewares/
│   └── authMiddleware.js
│
├── models/
│   └── users.js
│
├── routes/
│   └── authRoutes.js
│
server.js
.env
```

---

## ⚙️ Installation

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/your-repository.git
```

### 2️⃣ Install dependencies

```
npm install
```

### 3️⃣ Create a `.env` file in the root:

```
JWT_SECRET=your_secret_key
PORT=3000
```

### 4️⃣ Start the server

```
npm run dev
```

Server runs at:

```
http://localhost:3000
```

---

## 📌 API Endpoints

### 🟢 Public Routes

#### Register

```
POST /auth/register
```

Body:

```
{
  "username": "john",
  "password": "123456",
  "email": "john@email.com"
}
```

---

#### Login

```
POST /auth/login
```

Returns:

```
{
  "token": "YOUR_JWT_TOKEN"
}
```

---

## 🔒 Protected Routes

You must include this header:

```
Authorization: Bearer YOUR_TOKEN
```

---

### 👤 Dashboard (standard + admin)

```
GET /auth/dashboard
```

---

### 👑 Admin Only

```
GET /auth/admin
```

---

## 🔐 Authentication Flow

1. User registers
2. User logs in
3. Server generates JWT token
4. Client sends token in Authorization header
5. Middleware verifies token and role
6. Access is granted or denied

---

## ⚠️ Important

This project uses an in-memory array instead of a real database.
It is intended for study purposes.

---

## 📈 Future Improvements

* Password hashing with bcrypt
* Database integration (MongoDB or PostgreSQL)
* Refresh tokens
* Global error handling
* Input validation




