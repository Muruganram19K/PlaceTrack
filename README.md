# PlaceTrack: Job Application and Placement Tracker

A MERN app that helps students keep track of job applications, interview dates and offers in one place.

## Features
- Register and log in with hashed passwords and JWT
- Add, edit and delete applications
- Six stages: Wishlist, Applied, Assessment, Interview, Offer, Rejected
- Overview cards with offer rate, search and status filter
- Analytics and company summary tabs
- Input validation, private user data and animated responsive UI

## Technologies
MongoDB, Mongoose, Express, React, Node.js, Vite, Framer Motion, Lucide React, Supertest

## Architecture
React → REST API → routes → middleware → controllers → models → MongoDB

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | Register, log in |
| GET, POST | /api/applications | List, create |
| PATCH, DELETE | /api/applications/:id | Update, delete |

## Setup and run
Requires Node.js 20.6+ and MongoDB (local or Atlas).

Backend:

    cd server
    npm install
    copy .env.example .env
    npm run dev

Set `JWT_SECRET` (and `MONGO_URI` if using Atlas) in `.env`. On Mac/Linux use `cp` instead of `copy`.

Frontend, in a second terminal:

    cd client
    npm install
    npm run dev

Open http://localhost:5173

## Testing
    cd server
    npm test

See [testing notes](docs/TESTING.md).

## Screenshots
![Login](docs/screenshots/login.png)
![Dashboard](docs/screenshots/dashboard.png)

## AI development experience
Claude generated the starter code and UI design. My Code0 activities, checks and results are in [docs/CODE0_USAGE.md](docs/CODE0_USAGE.md).

### Tasks done with Code0
1. TO FILL
2. TO FILL
3. TO FILL

## Known limitations
- No password reset, reminders or pagination
- Token is stored in sessionStorage
- No frontend automated tests
- Not deployed