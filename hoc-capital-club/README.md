# HOC Capital Club - Local Setup Guide

## Prerequisites
- Node.js 18+ (https://nodejs.org)
- Python 3.10+ (https://python.org)
- MongoDB (https://mongodb.com/try/download/community) or MongoDB Atlas account

## Quick Start

### 1. Install Backend Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Backend Environment
Edit `backend/.env` and update:
```env
MONGO_URL="mongodb://localhost:27017"  # or your MongoDB Atlas connection string
DB_NAME="hoc_capital"
JWT_SECRET="your-secure-random-64-character-secret-key-here"
ADMIN_EMAIL="admin@hoccapital.com"
ADMIN_PASSWORD="your-secure-admin-password"
STRIPE_API_KEY="sk_test_your_stripe_key"  # Get from https://dashboard.stripe.com
```

### 3. Install Frontend Dependencies
```bash
cd frontend
npm install
# or
yarn install
```

### 4. Configure Frontend Environment
Edit `frontend/.env`:
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

### 5. Start MongoDB
Make sure MongoDB is running locally, or use MongoDB Atlas.

### 6. Start Backend Server
```bash
cd backend
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

### 7. Start Frontend Server (in a new terminal)
```bash
cd frontend
npm start
# or
yarn start
```

### 8. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8001/api

## Default Admin Credentials
- Email: admin@hoccapital.com
- Password: admin123 (change this in production!)

## Project Structure
```
├── backend/
│   ├── server.py          # FastAPI application
│   ├── requirements.txt   # Python dependencies
│   └── .env              # Backend environment variables
├── frontend/
│   ├── src/
│   │   ├── App.js        # Main React component
│   │   ├── App.css       # Styles
│   │   └── ...
│   ├── package.json      # Node dependencies
│   └── .env              # Frontend environment variables
└── README.md             # This file
```

## Features
- User registration & login (JWT authentication)
- Three membership tiers: Founder ($5K), Elite ($10K), Platinum ($25K)
- Stripe payment integration
- Contact form submissions
- Admin account with seeding

## Deployment
For production deployment:
1. Use MongoDB Atlas for database
2. Set secure JWT_SECRET (64+ random characters)
3. Use production Stripe keys
4. Deploy backend to Railway/Render/Fly.io
5. Deploy frontend to Vercel/Netlify

## Support
Contact: +2347042092539
Location: Lagos, NG
