# 🍔 FoodieHub - Full Stack Food Ordering System

A modern Full Stack Food Ordering Web Application built using **Spring Boot, React, MySQL, JWT Authentication, and Tailwind CSS**. The application allows customers to browse restaurants, order food online, make payments, and enables administrators to manage restaurants, food items, and users through a secure dashboard.

---

# 📌 Project Overview

FoodieHub is designed to simplify the online food ordering process by providing a seamless experience for both customers and administrators.

Customers can:

- Register and Login securely
- Browse restaurants
- View available food items
- Add items to cart
- Place orders
- Make payments
- View order history

Administrators can:

- Add, Edit and Delete Restaurants
- Add Food Items
- Manage Users
- Access a secure Admin Dashboard

---

# 🚀 Features

## 👤 User Features

- User Registration
- Secure Login using JWT Authentication
- Browse Restaurants
- View Restaurant Menus
- Add Food Items to Cart
- Place Orders
- Make Payments
- View Order History
- Logout

---

## 👨‍💼 Admin Features

- Secure Admin Login
- Dashboard for Management
- Add Restaurants
- Edit Restaurant Details
- Delete Restaurants
- Add Food Items
- View Registered Users
- Delete Users
- Logout

---

# 🔒 Security Features

- JWT Authentication
- Password Encryption using BCrypt
- Stateless Authentication
- Role-Based Access Control
- Protected REST APIs
- Token-based Authorization

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React Icons

---

## Backend

- Java
- Spring Boot
- Spring MVC
- Spring Data JPA
- Hibernate
- Spring Security
- JWT Authentication
- Maven

---

## Database

- MySQL

---

## Tools Used

- IntelliJ IDEA
- VS Code
- Postman
- Git
- GitHub

---

# 📂 Project Structure

```
FoodieHub
│
├── Backend
│   ├── Controllers
│   ├── Services
│   ├── Repositories
│   ├── Entities
│   ├── DTOs
│   ├── Security
│   ├── Configurations
│   └── Application
│
├── Frontend
│   ├── Components
│   ├── Pages
│   ├── API
│   ├── Assets
│   └── Routing
│
└── Database
```

---

# 🗄 Database Entities

The project consists of the following entities:

- User
- Restaurant
- FoodItem
- Cart
- CartItem
- Order
- Payment

Relationships are managed using JPA and Hibernate.

---

# 🔐 Authentication Flow

1. User registers.
2. Password is encrypted using BCrypt.
3. User logs in.
4. Spring Security authenticates credentials.
5. JWT Token is generated.
6. Token is returned to the frontend.
7. Frontend stores the token in Local Storage.
8. Every protected request includes the JWT token in the Authorization header.
9. Spring Security validates the token before allowing access.

---

# 👥 Role-Based Access Control

## USER

- Browse Restaurants
- View Food Items
- Manage Cart
- Place Orders
- Make Payments
- View Orders

## ADMIN

- Manage Restaurants
- Manage Food Items
- Manage Users
- Access Admin Dashboard

---

# 🎨 Frontend Pages

- Landing Page
- Register
- Login
- Home
- Restaurant Menu
- Cart
- Orders
- Admin Dashboard

---

# ⚙ REST APIs

## Authentication

- Register User
- Login User

---

## Restaurant APIs

- Get Restaurants
- Add Restaurant
- Update Restaurant
- Delete Restaurant

---

## Food APIs

- Get Food Items
- Add Food Item

---

## Cart APIs

- Add to Cart
- View Cart
- Remove Item

---

## Order APIs

- Place Order
- View Orders

---

## Payment APIs

- Make Payment

---

## User APIs

- View Users
- Delete User

---

# 💡 Highlights

- Responsive UI using Tailwind CSS
- JWT Authentication
- Spring Security Integration
- Role-Based Authorization
- RESTful API Architecture
- CRUD Operations
- MySQL Database Integration
- Admin Dashboard
- Clean Project Structure
- Secure Password Encryption

---

# 📸 Application Workflow

Landing Page

⬇

Register/Login

⬇

Browse Restaurants

⬇

View Food Items

⬇

Add to Cart

⬇

Place Order

⬇

Payment

⬇

Order History

---

Admin Login

⬇

Dashboard

⬇

Manage Restaurants

⬇

Manage Food Items

⬇

Manage Users

---

# 📈 Future Enhancements

- Restaurant Search
- Food Filtering
- User Profile Management
- Delivery Tracking
- Payment Gateway Integration (Razorpay/Stripe)
- Email Notifications
- Order Cancellation
- Ratings & Reviews
- Wishlist
- Coupons & Discounts

---

# 👨‍💻 Developed By

**Jyothish R**

Full Stack Java Developer

### Skills

- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Hibernate
- MySQL
- React.js
- Tailwind CSS
- REST APIs

---

# ⭐ Project Summary

FoodieHub is a secure, responsive, and feature-rich Full Stack Food Ordering application developed using modern Java Full Stack technologies. It demonstrates end-to-end application development including authentication, authorization, RESTful APIs, database integration, frontend development, and role-based administration while following clean architecture and industry-standard practices.
