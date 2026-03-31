# MERN E-Commerce Application

A full-stack eCommerce web application built with the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**. The application provides a complete online shopping experience including product browsing, user authentication, cart management, and order processing.

## Features

- User authentication and authorization (JWT)
- Browse and search products
- Product detail pages
- Add to cart functionality
- Order creation and management
- Admin dashboard for managing products and orders
- RESTful API architecture
- Responsive design for mobile and desktop

## Tech Stack

**Frontend**
- React.js
- CSS
- Axios

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Authentication**
- JSON Web Tokens (JWT)

## Project Structure

```
mern-ecommerce/
│
├── client/          # React frontend
├── server/          # Node.js/Express backend
├── models/          # MongoDB models
├── routes/          # API routes
├── controllers/     # Business logic
├── middleware/      # Auth middleware
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Oluwaseun-shola/Ecommerce_Mern-App.git
```

### 2. Navigate to the project folder

```bash
cd mern-ecommerce
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Install frontend dependencies

```bash
cd ../frontend
npm install
```

## Environment Variables

Create a `.env` file in the **server folder** and add:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

## Run the Application

### Start backend

```bash
cd server
npm run dev
```

### Start frontend

```bash
cd frontend
npm start
```

The app will run on:

```
Frontend: http://localhost:5173
Backend: http://localhost:5000
```

## Future Improvements

- Product reviews and ratings
- Wishlist functionality
- Order tracking
- Email notifications

## Author

**Oluwaseun Ogunbowale**

- GitHub: https://github.com/Oluwaseun-shola
- LinkedIn: www.linkedin.com/in/oluwaseun-ogunbowale

