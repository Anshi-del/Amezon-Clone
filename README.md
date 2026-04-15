# Amazon Clone Assignment

Amazon-inspired fullstack e-commerce app with a React SPA frontend, Express backend, and MySQL database.

## Tech Stack

- Frontend: React, React Router, Axios
- Backend: Node.js, Express
- Database: MySQL

## Project Structure

- `backend/` contains the API, MySQL models, schema, and seed script
- `frontend/` contains the React SPA, hooks, API layer, pages, and components

## Setup

1. Create a MySQL database and run [`backend/database/schema.sql`](/c:/Users/yashs/OneDrive/Desktop/amazon/backend/database/schema.sql).
2. Update [`backend/.env`](/c:/Users/yashs/OneDrive/Desktop/amazon/backend/.env) with your MySQL credentials.
3. Install backend dependencies:
   `cd backend && npm install`
4. Seed sample data:
   `cd backend && npm run seed`
5. Install frontend dependencies:
   `cd frontend && npm install`
6. Start the backend:
   `cd backend && npm run dev`
7. Start the frontend:
   `cd frontend && npm start`

## API Overview

- `GET /api/products`
- `GET /api/products/:id`
- `GET /api/categories`
- `GET /api/cart/:sessionId`
- `POST /api/cart`
- `PUT /api/cart/:cartItemId`
- `DELETE /api/cart/:cartItemId`
- `POST /api/orders`
- `GET /api/orders/:orderNumber`

## Assumptions

- The app uses a guest cart identified by a session ID stored in `localStorage`.
- Product images use seed URLs for demo purposes.
- No authentication is required for this assignment.
