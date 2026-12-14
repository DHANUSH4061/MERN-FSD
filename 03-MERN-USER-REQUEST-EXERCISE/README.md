# MERN-FSD Bank Requests

Standalone loan-request API. This exercise has its own MongoDB database and environment.

## Setup

```powershell
npm install
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
npm start
```

Set a private `JWT_SECRET` in `.env`. Create the first admin once with:

```powershell
node scripts/createAdmin.js
```

The script removes `ADMIN_PASSWORD` from `.env` after the admin is created.

Import `postman/MERN-FSD-Bank-Requests.postman_collection.json` into Postman
to run the API checks in order. Set the collection's `adminPassword` variable
to the password used when creating the admin.

## Endpoints

| Method | Path | Access |
|---|---|---|
| GET | `/health` | Public |
| POST, GET | `/api/auth/register`, `/api/auth/login` | Public |
| POST, GET | `/api/auth/logout`, `/api/auth/me` | Logged in |
| POST | `/api/requests` | USER |
| GET | `/api/requests/my` | USER |
| GET | `/api/requests` | ADMIN |
| GET | `/api/requests/:id` | Owner or ADMIN |
| PATCH | `/api/requests/:id` | Owner, while PENDING |
| PATCH | `/api/requests/:id/cancel` | Owner, while PENDING |
| PATCH | `/api/requests/:id/status` | ADMIN, while PENDING |
| GET | `/api/users`, `/api/users/:id` | ADMIN |
| GET | `/api/users/:id/requests` | ADMIN |
| DELETE | `/api/users/:id` | ADMIN, USER account only |
