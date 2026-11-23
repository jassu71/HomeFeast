# HomeFeast – Technical Architecture

## 1. Architecture Overview

HomeFeast follows a client-server architecture using the MERN stack.

## 2. Frontend

Technology: React.js

Responsibilities:
- Display user interfaces.
- Manage navigation.
- Display food listings.
- Handle customer interactions.
- Communicate with backend APIs.

## 3. Backend

Technology: Node.js and Express.js

Responsibilities:
- Handle API requests.
- Manage authentication.
- Process orders.
- Manage subscriptions.
- Handle user roles and permissions.

## 4. Database

Technology: MongoDB

Core collections:
- Users
- Home Cooks
- Menus
- Orders
- Subscriptions
- Reviews

## 5. Communication

The frontend communicates with the backend through REST APIs using HTTP requests.

The backend interacts with MongoDB to store and retrieve application data.

## 6. Deployment

Frontend: Vercel

Backend: Render

Database: MongoDB Atlas