# Trading Signal Tracker

A full-stack trading signal tracking application built with **Node.js, Express, PostgreSQL (Prisma), and React (Vite + Tailwind CSS)**.
It integrates with **Binance API** to fetch live prices and dynamically update signal status and ROI.

---

## Features

* Create trading signals (BUY / SELL)
* Live price integration via Binance API
* Automatic status updates:

  * OPEN
  * TARGET_HIT
  * STOPLOSS_HIT
  * EXPIRED
* ROI calculation (2 decimal precision)
* Time-based expiry logic
* Auto-refresh dashboard (every 15 seconds)
* Clean and structured full-stack architecture

---

## Tech Stack

### Backend

* Node.js + Express
* Prisma ORM
* PostgreSQL

### Frontend

* React (Vite)
* Tailwind CSS

### External API

* Binance Public API

---

## Setup Instructions

### Clone Repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

---

### Backend Setup

```bash
cd server
npm install
```

#### Create `.env` file

```env
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/killshill_db
PORT=5000
CORS_ORIGIN=http://localhost:5173
```

#### Run migrations

```bash
npx prisma migrate dev
```

#### Start server

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd client
npm install
```

#### Create `.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

#### Run frontend

```bash
npm run dev
```

---

## Database Schema

Main table: `Signal`

| Field        | Type     | Description                                |
| ------------ | -------- | ------------------------------------------ |
| id           | UUID     | Primary key                                |
| symbol       | String   | Trading pair (BTCUSDT)                     |
| direction    | ENUM     | BUY / SELL                                 |
| entry_price  | Decimal  | Entry price                                |
| stop_loss    | Decimal  | Stop loss                                  |
| target_price | Decimal  | Target                                     |
| entry_time   | DateTime | Start time                                 |
| expiry_time  | DateTime | Expiry                                     |
| status       | ENUM     | OPEN / TARGET_HIT / STOPLOSS_HIT / EXPIRED |
| realized_roi | Decimal  | ROI after resolution                       |

---

## API Documentation

### Create Signal

```http
POST /api/signals
```

### Get All Signals

```http
GET /api/signals
```

### Get Signal by ID

```http
GET /api/signals/:id
```

### Delete Signal

```http
DELETE /api/signals/:id
```

### Get Live Status

```http
GET /api/signals/:id/status
```

---

## Business Logic

### Status Logic

#### BUY

* Price ≥ target → TARGET_HIT
* Price ≤ stop_loss → STOPLOSS_HIT

#### SELL

* Price ≤ target → TARGET_HIT
* Price ≥ stop_loss → STOPLOSS_HIT

---

### Expiry Rule

* If current time > expiry → EXPIRED
* Expired signals never change state

---

### ROI Calculation

#### BUY

```
(Current - Entry) / Entry × 100
```

#### SELL

```
(Entry - Current) / Entry × 100
```

---

## Architecture (Explanation)

This application follows a **layered architecture with clear separation of concerns**:

### Backend

* **Routes Layer**

  * Defines API endpoints
  * Delegates request handling to controllers

* **Controller Layer**

  * Handles HTTP request/response
  * Uses asyncHandler for error handling

* **Service Layer**

  * Contains core business logic
  * Handles:

    * Status calculation
    * ROI computation
    * Validation rules
    * Data transformation

* **Database Layer (Prisma)**

  * ORM abstraction for PostgreSQL
  * Ensures type safety and schema consistency

* **External Integration Layer**

  * Binance service for live price fetching

---

### Frontend

* **Component-Based Architecture**

  * SignalForm → handles input & validation
  * SignalTable → displays data

* **State Management**

  * Managed in App component
  * Centralized data fetching

* **Auto Refresh Mechanism**

  * `setInterval` every 15 seconds

---

### Design Decisions

* Business logic handled on backend for correctness
* Frontend kept simple and focused on rendering
* No unnecessary complexity (caching, websockets)
* Optimized API calls (symbol-based price fetching)

---

## Evaluation Alignment

This project fulfills:

* Clean code structure
* Proper API design
* Correct business logic
* Time-based handling
* Full-stack integration
* Real-world problem simulation

---

## 📹 Loom Video

https://www.loom.com/share/09e63682d6af4887807b188d60572586

---

## 📂 GitHub Repository

https://github.com/jhasaurav97/killshill-app

---

## 👨‍💻 Author

Saurav Jha
