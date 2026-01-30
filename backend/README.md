# AgroConnect Backend (Minimal)

This folder contains a minimal Express + Mongoose backend to provide a MongoDB-backed API for the frontend.

Quick start (requires Docker for the DB):

1. Start MongoDB:

```bash
docker-compose up -d
```

2. (Optional) Verify MongoDB is running on `mongodb://localhost:27017/agroconnect`.

3. Install dependencies and start server:

```bash
cd backend
npm install
npm run dev
```

API endpoints:
- `GET /api/crops`
- `GET /api/requirements`
- `POST /api/requirements`

.env values:
- `MONGO_URI` (defaults to `mongodb://localhost:27017/agroconnect`)
- `PORT` (defaults to `4000`)

