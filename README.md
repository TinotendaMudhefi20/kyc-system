# kyc-system
Kyc system which allows users to apply for a loan , then the admin will review if the users are applicable or not , approves , declines the loan request,

# KYC Loan Application System

##  Overview

This project is a **KYC (Know Your Customer) Loan Application System** that allows applicants to:

* Submit loan applications
* Verify identity via OTP
* Upload identification documents
* Track application status

An admin can review applications and approve or reject them.

---

## Tech Stack

### Backend

* NestJS
* PostgreSQL
* Prisma ORM

### Frontend

* React (Vite)
* Bootstrap
* Axios

---

## Features

### Applicant Flow

1. Submit loan application
2. Receive OTP (demo)
3. Verify OTP
4. Upload identification document
5. View application status

---

###  Verification Steps

* **Step 1:** OTP Verification
* **Step 2:** Document Upload & Admin Review

---

## Admin Flow

* View all applicants
* Approve or reject applications
* Update final status

---

## System Architecture

### Backend (NestJS)

* Modular structure
* RESTful API design
* Prisma ORM for database access

### Frontend (React)

* Component-based architecture
* React Router for navigation
* Axios for API communication

---

# API Endpoints

 Applicants

* `POST /applicants` → Create application
* `POST /applicants/:id/verify-otp` → Verify OTP
* `POST /applicants/:id/documents` → Upload document
* `GET /applicants/:id/status` → Get application status

 Admin

* `GET /admin/applicants` → List applicants
* `PATCH /admin/applicants/:id/review` → Approve or reject

---

## 🗄️ Database Design

Applicant

* id
* fullName
* email
* phone
* nationalId
* loanAmount
* loanPurpose
* otpCode
* otpVerified
* status

 Document

* id
* applicantId
* fileName
* filePath
* documentType
* verificationStatus

---
 Setup Instructions

1 Clone Repository

```bash
git clone this repo
cd kyc_app
```

---

2 Backend Setup


cd backend
npm install
```

Create `.env` file:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/kyc_db"
```

Run migrations:


npx prisma migrate dev
```

Start backend:

run cmd

npm run start:dev
```

---

<<<<<<< HEAD
###  Frontend Setup
=======
### 3️⃣ Frontend Setup
>>>>>>> 9914942 (Clean repo and update README)

run cmd

cd frontend
npm install
npm run dev
```

---

 Application URLs

* Frontend: http://localhost:5173
* Backend: http://localhost:3000

---

 Notes

* OTP is simulated (returned in response for testing)
* File uploads support PDF, JPG, PNG
* No authentication required for admin (prototype)

---

 Design Decisions

* Focused on **core KYC workflow** rather than complex UI
* Used **Bootstrap** for clean UI
* Implemented **two-step verification process**
* Structured for scalability and maintainability

---

 Possible Improvements

* Add JWT-based authentication for admin
* Integrate real OTP (SMS/Email)
* Use cloud storage (AWS S3)
* Improve UI with advanced components

---

 Author

**Tinotenda Mudhefi**

---

#Submission

Repository shared with:
`git@mlfafrica.org`
