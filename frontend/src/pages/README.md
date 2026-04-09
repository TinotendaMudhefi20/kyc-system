
 KYC Loan Application System

 Overview

This project is a KYC (Know Your Customer) Loan Application System that allows applicants to:

* Submit loan applications
* Verify identity via OTP
* Upload identification documents
* Track application status

An admin can review applications and approve or reject them.

---

--------------Tech Stack

 Backend

* NestJS
* PostgreSQL
* Prisma ORM

-----------Frontend

* React (Vite)
* Bootstrap
* Axios

---

-----------Features

------------- Applicant Flow

1. Submit loan application
2. Receive OTP (demo)
3. Verify OTP
4. Upload identification document
5. View application status

---

----------------Verification Steps

Step 1: OTP Verification
Step 2: Document Upload & Admin Review

---

 Admin Flow

* View all applicants
* Approve or reject applications
* Update final status

---

System Architecture

 Backend (NestJS)

* Modular structure
* RESTful API design
* Prisma ORM for database access

 Frontend (React)

* Component-based architecture
* Page routing using React Router
* API integration using Axios

---

 API Endpoints (Core)

Applicants

* `POST /applicants` → Create application
* `POST /applicants/:id/verify-otp` → Verify OTP
* `POST /applicants/:id/documents` → Upload document
* `GET /applicants/:id/status` → Get application status

 Admin
`GET /admin/applicants` → List applicants
`PATCH /admin/applicants/:id/review` → Approve/Reject

---

  Database Design (Simplified)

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

  makesure to install

  prisma version 6...
  postgres 18
  

1 Clone the repository

```use terminal or cmd 

git clone (this repo url)
cd kyc-app
```

---

### 2 Backend Setup

```cmd

cd backend
npm install
```

Create `.env` file:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/kyc_db"
```

Run migrations:

```bash
npx prisma migrate dev
```

Start backend:

```bash
npm run start:dev
```

---

### 3 Frontend Setup

`cmd / powershell

cd frontend
npm install
npm run dev
```

---

##  Application URLs

* Frontend: http://localhost:5173
* Backend: http://localhost:3000

---


 Demo Credentials

(No authentication required for this prototype)

---

##  Notes

* OTP is simulated and returned in the response for demo purposes
* File uploads support PDF, JPG, PNG
* Admin actions directly affect application status

---

 Design Decisions

* Focused on core KYC workflow rather than advanced UI complexity
* Used Bootstrap for clean and responsive UI
* Implemented two-step verification process
* Structured code for scalability and maintainability

---

Possible Improvements

* Add authentication (JWT-based admin login)
* Email/SMS OTP integration
* Cloud file storage (AWS S3)
* Advanced validation and error handling

---

 Author

Tinotenda Mudhefi

---



Repository shared with:
`git@mlfafrica.org`
