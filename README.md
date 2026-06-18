# Store Rating Platform

Production-ready full-stack store rating platform with role-based access for admins, normal users, and store owners.

## Tech Stack

- Frontend: React, React Router, Axios, React Hook Form, Material UI, Context API, Vite
- Backend: Node.js, Express, Prisma ORM, JWT, bcrypt
- Database: PostgreSQL
## Features

- JWT authentication with `register`, `login`, `logout`, `change-password`, and `profile`
- Role-based routing and backend authorization for `ADMIN`, `USER`, and `STORE_OWNER`
- Admin dashboards for user, store, and rating totals
- Admin user management with create, search, filter, sort, and pagination
- Admin store management with create, search, sort, pagination, and average rating display
- User store listing with search, overall rating display, and submit/update rating flows
- Store owner dashboard with average rating and list of submitted ratings
- Prisma migrations and seed data
- Helmet, CORS, rate limiting, validation, and standardized API responses

## Folder Structure

```text
backend/
  prisma/
  src/
frontend/
  src/
README.md
```

## Environment Variables

Backend `.env`

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/store_rating_platform?schema=public
JWT_SECRET=change_this_super_secret_value
PORT=5000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Frontend `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

## Local Setup

1. Install Node.js 20+ and PostgreSQL 16+.
2. Install PostgreSQL and create a database named `store_rating_platform`.
3. Copy `backend/.env.example` to `backend/.env`.
4. Update `backend/.env` with your PostgreSQL password.
5. Copy `frontend/.env.example` to `frontend/.env`.
6. Install dependencies:

```bash
cd backend && npm install
cd ../frontend && npm install
```

7. Generate Prisma client and run migrations:

```bash
cd backend
npx prisma generate
npx prisma migrate deploy
```

8. Seed the database:

```bash
npm run prisma:seed
```

9. Start the backend:

```bash
npm run dev
```

10. Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Example local `DATABASE_URL`:

```env
DATABASE_URL=postgresql://postgres:your_postgres_password@localhost:5432/store_rating_platform?schema=public
```

## Database Migration Commands

```bash
cd backend
npx prisma generate
npx prisma migrate dev
npx prisma migrate deploy
```

## Seed Command

```bash
cd backend
npm run prisma:seed
```

## Run Commands

```bash
cd backend && npm run dev
cd frontend && npm run dev
```

## API Documentation

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/change-password`
- `GET /api/auth/profile`

### Admin

- `GET /api/admin/dashboard`
- `POST /api/admin/users`
- `GET /api/admin/users`
- `GET /api/admin/users/:id`
- `POST /api/admin/stores`
- `GET /api/admin/stores`

### User

- `GET /api/stores`
- `GET /api/stores/search`
- `POST /api/ratings`
- `PUT /api/ratings/:id`

### Store Owner

- `GET /api/store-owner/dashboard`
- `GET /api/store-owner/ratings`

All success responses follow:

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

All error responses follow:

```json
{
  "success": false,
  "message": "Error message"
}
```

## Seed Accounts

- Admin: `admin@storerating.com` / `Password@1`
- Store Owner 1: `owner1@storerating.com` / `Password@1`
- Store Owner 2: `owner2@storerating.com` / `Password@1`
- Users: `user1@storerating.com` to `user10@storerating.com` / `Password@1`

## Notes

- The requested seed combination of 2 store owners and 5 stores conflicts with a strict one-owner-per-store relationship. The schema preserves one owner per store when assigned, and the seed includes 2 assigned owner stores plus 3 unassigned stores so the app can satisfy both requirements operationally.
