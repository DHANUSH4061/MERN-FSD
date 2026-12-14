# MERN-FSD JWT Authentication

## Setup

```powershell
npm install
Copy-Item .env.example .env
npm start
```

Set `JWT_SECRET`, `MONGO_URI`, and the required admin variables in `.env`.

Create the first admin:

```powershell
npm run create-admin
```

## Endpoints

| Method | Path | Access |
|---|---|---|
| GET | `/health` | Public |
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/logout` | Logged in |
| GET | `/api/auth/me` | Logged in |
| GET | `/api/users` | ADMIN |
| GET | `/api/users/:id` | Own profile or ADMIN |
| PATCH | `/api/users/:id` | Own profile or ADMIN |
| DELETE | `/api/users/:id` | ADMIN |
