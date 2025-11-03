# Fastor Node.js Assignment

## 📌 Overview

This project is a backend for a **CRM system** built using **Node.js**, **Express**, and **PostgreSQL**.
It allows employees to manage and claim client enquiries, with JWT-based authentication.

---

## 🚀 Features

* Employee Register & Login (JWT Authentication)
* Public Enquiry Form API (No Auth Required)
* Claim Enquiry API
* Fetch All Unclaimed Enquiries
* Fetch Claimed Enquiries for Logged-in User

---

## 🔧 Tech Stack

* **Node.js** + **Express**
* **PostgreSQL**
* **Sequelize ORM**
* **JWT Authentication**

---

## ⚙️ Installation & Setup

```bash
# 1. Clone the repo
git clone https://github.com/your-username/fastor-nodejs-assignment.git

# 2. Navigate to project folder
cd fastor-nodejs-assignment

# 3. Install dependencies
npm install

# 4. Create PostgreSQL database and update credentials in db.js
# Example:
# const sequelize = new Sequelize('fastor_db', 'postgres', 'yourpassword', { host: 'localhost', dialect: 'postgres' });

# 5. Run the server
npm start
```

---

## 🔑 API Endpoints

### Auth Routes

| Method | Endpoint             | Description           |
| ------ | -------------------- | --------------------- |
| POST   | `/api/auth/register` | Register new employee |
| POST   | `/api/auth/login`    | Employee login        |

### Enquiry Routes

| Method | Endpoint                 | Description                             |
| ------ | ------------------------ | --------------------------------------- |
| POST   | `/api/enquiry/public`    | Public form (no auth)                   |
| GET    | `/api/enquiry`           | Get all unclaimed enquiries             |
| POST   | `/api/enquiry/claim/:id` | Claim an enquiry                        |
| GET    | `/api/enquiry/my`        | Get enquiries claimed by logged-in user |

---

## 🥪 Example Test with Postman

1. Register or login employee → Get JWT token
2. Use token as `Bearer <token>` in header
3. Test other APIs sequentially
