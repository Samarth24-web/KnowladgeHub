# 📘 Knowledge Sharing Platform with AI Assist

A full-stack Knowledge Sharing Platform where users can create, share, and manage technical articles with AI-powered assistance.

Built using:

* **Frontend:** React (Vite)
* **Backend:** Spring Boot 3
* **Database:** MySQL
* **Authentication:** JWT (JSON Web Token)

---

# 🚀 Features

## 🔐 Authentication

* User Signup
* User Login
* JWT-based authentication
* Protected routes
* Logout functionality

## 📝 Article Management

* Create article
* Edit article
* Delete article (author only)
* View all articles
* View single article details
* Dashboard (My Articles)

## 🤖 AI Assist

* Improve article content (mock AI service)
* Auto-generated summary

## 🔎 Search

* Search articles by title

## 🛡 Security

* Stateless authentication
* Token-based API protection
* CORS configuration
* Role: USER

---

# 🏗 Project Architecture

```
KnowledgeAdda/
│
├── backend/
│   ├── config/
│   ├── controller/
│   ├── dto/
│   ├── model/
│   ├── repository/
│   ├── service/
│   ├── security/
│   └── exception/
│
└── frontend/
    ├── components/
    ├── pages/
    ├── services/
    ├── context/
    ├── App.jsx
    └── index.css
```

---

# 🧠 Backend Architecture (Spring Boot)

### Layers:

1. **Controller Layer**

   * Handles HTTP requests
   * Maps endpoints

2. **Service Layer**

   * Business logic
   * AI integration
   * JWT generation

3. **Repository Layer**

   * JPA interaction with MySQL

4. **Security Layer**

   * JWT token creation
   * Token validation
   * CORS configuration

---

# 🔐 Authentication Flow

1. User signs up or logs in
2. Backend generates JWT token
3. Token stored in localStorage
4. Axios interceptor attaches token to every request
5. Backend validates token
6. Protected endpoints accessible

---

# 🗄 Database Design

## Tables

### 1️⃣ users

| Column   | Type    |
| -------- | ------- |
| id       | BIGINT  |
| username | VARCHAR |
| email    | VARCHAR |
| password | VARCHAR |

---

### 2️⃣ article

| Column     | Type        |
| ---------- | ----------- |
| id         | BIGINT      |
| title      | VARCHAR     |
| category   | VARCHAR     |
| tags       | VARCHAR     |
| summary    | TEXT        |
| content    | LONGTEXT    |
| author_id  | BIGINT (FK) |
| created_at | DATETIME    |
| updated_at | DATETIME    |

---

# 🛠 Technologies Used

## Backend

* Spring Boot 3
* Spring Security 6
* Spring Data JPA
* MySQL
* JWT (jjwt 0.11.5)
* Maven

## Frontend

* React
* Vite
* Axios
* React Router DOM
* Context API

---

# ⚙️ Setup Instructions

---

## 🖥 Backend Setup

### 1️⃣ Create Database

```sql
CREATE DATABASE knowledgehub;
```

---

### 2️⃣ Configure application.properties

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/knowledgehub
spring.datasource.username=root
spring.datasource.password=yourpassword

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

jwt.secret=MySecretKeyMySecretKeyMySecretKey12345
jwt.expiration=86400000
```

---

### 3️⃣ Run Backend

```bash
mvn clean install
mvn spring-boot:run
```

Backend runs on:

```
http://localhost:8080
```

---

## 🌐 Frontend Setup

### 1️⃣ Install Dependencies

```bash
npm install
```

---

### 2️⃣ Run Frontend

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# 🔎 API Endpoints

## 🔐 Auth

| Method | Endpoint         | Description   |
| ------ | ---------------- | ------------- |
| POST   | /api/auth/signup | Register user |
| POST   | /api/auth/login  | Login user    |

---

## 📝 Articles

| Method | Endpoint           | Description      |
| ------ | ------------------ | ---------------- |
| GET    | /api/articles      | Get all articles |
| POST   | /api/articles      | Create article   |
| PUT    | /api/articles/{id} | Update article   |
| DELETE | /api/articles/{id} | Delete article   |

---

# 🔥 AI Feature

AI service currently mocked:

* Improves article content
* Generates summary automatically

Future integration ready for:

* OpenAI API
* Claude API

---

# 📦 Future Enhancements

* Role-based access (Admin)
* Real AI API integration
* Like & comment system
* Pagination
* Image upload
* Cloud deployment (AWS / Azure)
* Docker support

---

# 🎥 Demo Checklist

During demo show:

1. Signup
2. Login
3. Token stored
4. Create article
5. AI improve
6. Edit article
7. Delete article
8. Search functionality
9. Logout
10. Protected route blocking

---

# 📌 Important Notes

* JWT is stateless
* No server session used
* CORS enabled for frontend
* Password currently stored in plain text (for demo only)
* In production use BCrypt encoder

---

# 👨‍💻 Developed By

Samarth
