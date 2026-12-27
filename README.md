# TradeSphere — MERN Stack Trading Platform

TradeSphere is a full-stack stock trading simulation platform inspired by Zerodha. Built using the MERN stack, it provides an interactive trading dashboard where users can explore stocks, view portfolio information, and simulate trading operations.

The application includes JWT-based authentication, protected routes, user-specific order management, RESTful APIs, and a responsive user interface.

## Live Demo

- Live Application: https://tradesphere-frontend.vercel.app
- GitHub Repository: https://github.com/pooja19024/tradesphere-mern

## Key Features

### Authentication and Authorization
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- HTTP-only cookies for authentication
- Protected dashboard routes
- User profile and logout functionality

### Trading Dashboard
- Interactive trading dashboard
- Stock watchlist with illustrative market prices
- Holdings and positions overview
- Simulated buy and sell orders
- User-specific order history
- Funds and margin overview using demonstration data
- Data visualization using Chart.js

### Backend and Security
- RESTful APIs using Express.js
- MongoDB integration using Mongoose
- Authentication middleware
- User-specific data access
- Server-side input validation
- Environment-based configuration
- CORS and request origin validation
- API error handling

## Technology Stack

| Category | Technologies |
|----------|-------------|
| Frontend | React.js, Vite, HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt, HTTP-only cookies |
| Data Visualization | Chart.js |
| API Testing | Postman |
| Version Control | Git, GitHub |
| Deployment | Vercel, Render |

## Project Architecture

The application follows a modular architecture with separate services for the landing page, trading dashboard, trading APIs, and authentication.

```text
tradesphere-mern/
│
├── frontend/
│   └── Landing page, registration and login
│
├── dashboard/
│   └── Trading dashboard and portfolio interface
│
├── backend/
│   └── Trading APIs and database operations
│
├── user_Authentication/
│   └── server/
│       └── Authentication APIs and middleware
│
└── README.md
```

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register a new user |
| POST | /api/auth/login | Authenticate a user |
| GET | /api/auth/profile | Retrieve user profile |
| POST | /api/auth/logout | End the user session |

### Trading APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /allHoldings | Retrieve user holdings |
| GET | /allPositions | Retrieve user positions |
| GET | /allOrders | Retrieve user order history |
| POST | /newOrder | Create a simulated trading order |

Trading endpoints require authentication.

## Getting Started

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account or a local MongoDB instance

### 1. Clone the Repository

```bash
git clone https://github.com/pooja19024/tradesphere-mern.git
cd tradesphere-mern
```

### 2. Install Dependencies

Run the following commands from the project root:

```bash
cd frontend
npm install

cd ../dashboard
npm install

cd ../backend
npm install

cd ../user_Authentication/server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside both the `backend` and
`user_Authentication/server` directories.

Backend configuration:

```env
PORT=3002
MONGO_URL=your_mongodb_connection_string
TOKEN_KEY=your_jwt_secret
NODE_ENV=development
```

Authentication server configuration:

```env
PORT=4000
MONGO_URL=your_mongodb_connection_string
TOKEN_KEY=your_jwt_secret
NODE_ENV=development
```

Both services must use the same JWT secret.

Environment variables containing credentials must not be
committed to version control.

### 4. Run the Application

Open four separate terminals from the project root.

Terminal 1 — Frontend:

```bash
cd frontend
npm run dev
```

Terminal 2 — Dashboard:

```bash
cd dashboard
npm run dev
```

Terminal 3 — Trading Backend:

```bash
cd backend
npm start
```

Terminal 4 — Authentication Server:

```bash
cd user_Authentication/server
npm start
```

### Local Development URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Dashboard | http://localhost:3001 |
| Trading Backend | http://localhost:3002 |
| Authentication Server | http://localhost:4000 |

## Deployment

TradeSphere is deployed using the following cloud services:

| Component | Hosting Platform |
|-----------|------------------|
| Frontend | Vercel |
| Trading Dashboard | Vercel |
| Trading Backend | Render |
| Authentication Server | Render |
| Database | MongoDB Atlas |

The frontend uses Vercel rewrites to route authentication,
trading API, and dashboard requests through a single origin.

Both React applications use Vite for development and
production builds.

Backend services are hosted on Render's free tier.
Initial requests may take longer when the services
are waking up from inactivity.

## Future Enhancements

- Real-time stock market API integration
- Automated portfolio updates after simulated trades
- Advanced portfolio analytics
- Transaction history and performance reports
- Automated unit and integration testing

## Disclaimer

TradeSphere is an independent educational project developed
to demonstrate full-stack web development concepts.

The platform uses illustrative market data and simulated
trading operations. It does not execute real financial
transactions, provide investment advice, or operate as
a registered stockbroker.

TradeSphere is not affiliated with Zerodha.

## Author

**Pooja Kumari**

MCA Graduate | MERN Stack Developer

- GitHub: https://github.com/pooja19024
- LinkedIn: https://www.linkedin.com/in/pooja-kumari24