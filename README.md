# Blog Management REST API

A production-ready, secure, and fully scalable RESTful API built using **Node.js**, **Express**, and **MongoDB (Mongoose)**. This project implements comprehensive user authentication, role-based resource access, blog post CRUD with ownership authorization, server-side search, pagination, and robust input validation.

---

## 🚀 Features

- 🔐 **User Authentication Engine**: Secure registration and login using password hashing (`bcryptjs`) and stateless session management via JSON Web Tokens (`JWT`).
- 📂 **Relational NoSQL Schemas**: Structural schemas with deep data references connecting Users (Authors), Categories, and Posts using Mongoose ObjectIds.
- 🔍 **Advanced Query System**: Integrated search utilizing regular expressions (`$regex`) and customizable pagination limits (`page`, `limit`) on public feeds.
- 🛡️ **Input Validation Middleware**: Strict payload verification using `express-validator` to intercept malformed parameters before reaching database controllers.
- ⚙️ **Unified Error Architecture**: Centralized asynchronous error-handling middleware ensuring graceful JSON responses for unhandled route matching or runtime exceptions.

---

## 🛠️ Tech Stack

- **Runtime Environment**: Node.js
- **Backend Framework**: Express.js
- **Database**: MongoDB Atlas / Mongoose ODM
- **Security**: JWT (JsonWebToken), Bcryptjs
- **Validation**: Express-Validator
- **Development Utility**: Nodemon

---

## 📂 Project Architecture

```text
rest_api_project/
├── config/
│   └── db.js                 # Database Connection Configuration
├── controllers/
│   ├── authController.js     # User Authentication Operations
│   ├── categoryController.js # Category Management Logic
│   └── postController.js     # Blog Post CRUD & Query Logic
├── middleware/
│   ├── authMiddleware.js     # JWT Verification & Profile Locks
│   └── validationMiddleware.js# Input Constraints Rules
├── models/
│   ├── userModel.js          # User Schema
│   ├── categoryModel.js      # Category Schema
│   └── postModel.js          # Blog Post Schema
├── routes/
│   ├── authRoutes.js         # /api/auth Endpoints
│   ├── categoryRoutes.js     # /api/categories Endpoints
│   └── postRoutes.js         # /api/posts Endpoints
├── .env.example              # Template Environment File
├── app.js                    # Core App Configuration & Middleware Pipeline
├── index.js                  # Server Bootstrapper Entry Point
└── package.json              # Project Dependencies & Scripts
