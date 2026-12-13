# 🍲 HomeFeast – Homemade Food Delivery Platform

HomeFeast is a full-stack homemade food delivery web application that connects customers with homemade food and cooks. Users can explore meals, add items to their cart, place orders, and manage their accounts. The platform includes authentication and a cook dashboard.

---

## 🚀 Features

### 👤 Authentication
- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Customer and cook roles
- Logout functionality

### 🍱 Food & Shopping
- Browse homemade meals
- Add meals to cart
- Increase or decrease quantities
- Remove items from cart
- Checkout and place orders

### 📦 Order Management
- Place food orders
- Store orders in MongoDB
- View order history
- Order confirmation

### 👨‍🍳 Cook Dashboard
- Dedicated cook dashboard
- Role-based user experience
- Food and order management interface

### 🎨 User Interface
- Responsive React interface
- Interactive navigation
- Shopping cart indicator
- Login/logout navigation states

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication
- bcryptjs
- JSON Web Tokens (JWT)

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm

---

## 📁 Project Structure

```text
HomeFeast/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── FoodSection.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── OrderSuccess.jsx
│   │   │   └── MyOrders.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── CookDashboard.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/HomeFeast.git
```

```bash
cd HomeFeast
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used for signing JWT tokens |

**Never upload your `.env` file or actual credentials to GitHub.**

---

## 🧑‍💻 Application Workflow

1. Users register as customers or cooks.
2. Registered users log in.
3. Customers browse homemade meals.
4. Customers add meals to their cart.
5. Customers proceed to checkout.
6. Orders are submitted to the backend.
7. MongoDB stores application data.
8. Users can access the appropriate dashboard and features.

---

## 🔮 Future Enhancements

- Online payment integration
- Live order tracking
- Cook approval and verification
- Food image uploads
- Advanced search and filters
- Customer reviews and ratings
- Email notifications
- Deployment with production database
- Secure role-based API authorization

---

## 👨‍💻 Developer

**Jaswanth Kumar**

Full Stack Developer | AI & Machine Learning Enthusiast

Portfolio: https://jaswanthbitra.netlify.app/

---

## 📄 License

This project is intended for educational and portfolio purposes.

---

⭐ If you find this project interesting, feel free to explore the repository!
