# 🏨 SIT Final Submission — Hotel Booking System

**Course:** Introduction to Full Stack Development  
**Project Title:** Hotel Booking System  
**Submitted By:** [jayesh sharma]  
**Institute:** [symbiosis institute of technology]  
**Date:** [10 november 2025]

---

## 📘 Project Overview

The **Hotel Booking System** is a full-stack web application that allows users to browse hotel rooms, view details, and make room bookings online.  
It demonstrates all key components of the full-stack development lifecycle — **Frontend (React)**, **Backend (Node.js + Express.js)**, and **Database (MongoDB)** — integrated seamlessly into one working solution.

---

## 🧱 System Architecture

| Layer | Technology | Description |
|--------|-------------|-------------|
| **Frontend** | React + Vite + Bootstrap | Dynamic and responsive user interface with multiple pages (Home, Rooms, About, Contact). Uses React Router for navigation and Axios for API integration. |
| **Backend** | Node.js + Express.js | RESTful API that handles booking requests, performs CRUD operations, and connects to MongoDB. |
| **Database** | MongoDB (Mongoose) | Stores booking details such as customer info, room type, and dates. |
| **Integration** | Axios + Express Routes | Frontend communicates with backend through Axios to send and fetch booking data. |

---

## 🧩 Features Implemented

### 🌐 Frontend
- Developed using **React (Vite)** with **Bootstrap 5**
- **Responsive UI** with four main pages:
  - **Home Page:** Overview of the hotel
  - **Rooms Page:** List of rooms with booking modal
  - **About Page:** Information about services and sustainability
  - **Contact Page:** Simple contact form and embedded Google Map
- State management using **React Context API**
- Integrated **Axios** for backend API communication

### ⚙️ Backend
- Built using **Node.js** and **Express.js**
- REST API Endpoints:
  - `POST /api/bookings` → Create a booking
  - `GET /api/bookings` → Fetch all bookings
  - `GET /api/bookings/:id` → Fetch a single booking
  - `DELETE /api/bookings/:id` → Delete a booking
- Modular structure following **MVC pattern**
- Used **Mongoose** to interact with MongoDB
- Added **nanoid** for generating unique booking IDs
- Configured environment variables using `.env`

### 🗃️ Database
- **MongoDB Atlas / Local MongoDB** connection
- Schema design using **Mongoose models**
- Automatic timestamps and data validation

### 🔗 Integration
- The frontend booking form sends data to backend via **Axios**
- Backend stores data into **MongoDB**
- Confirmation returned to the user via API response

---

## ⚙️ Installation & Setup Instructions

### 🪄 Prerequisites
- Node.js (v16 or above)
- MongoDB (local or cloud - MongoDB Atlas)
- Git (for version control)

### 🧩 Steps to Run Locally

#### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/sit_final_submission.git
cd sit_final_submission
