# MERN-FSD

A MongoDB and Express user-management API.

## Requirements

- Node.js 20.19 or newer
- MongoDB, running locally or available through a connection URI

## Setup

```powershell
npm install
Copy-Item .env.example .env
```

Set `MONGO_URI` in `.env`, then start the API:

```powershell
npm start
```

The server listens on port `5000` by default. Set `PORT` to change it.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check server health |
| `POST` | `/api/users` | Create a user |
| `GET` | `/api/users` | List users |
| `GET` | `/api/users/:id` | Get a user |
| `PUT`, `PATCH` | `/api/users/:id` | Update a user |
| `DELETE` | `/api/users/:id` | Delete a user |

Create a user with JSON fields `name`, `email`, and `password`; `age` and
`role` are optional. Passwords are hashed before storage and are not included
in API responses.

Run the test suite with `npm test`.

## Additional exercises

The repository also includes Exercises 4 and 5:

- `4-MERN-AUTH-FRONTEND-EXERCISE`: React authentication frontend.
- `5-MERN-REQUEST-WORKFLOW-EXERCISE`: React request-management client with an Express/MongoDB workflow server.

Run the authentication frontend:

```powershell
npm run exercise4
npm run build:exercise4
```

Run the Exercise 5 server and client in separate terminals:

```powershell
npm run exercise5:server
npm run exercise5
npm run build:exercise5
```

Exercise 5 requires `MONGO_URI` and `JWT_SECRET`. Copy and update the example
file inside `5-MERN-REQUEST-WORKFLOW-EXERCISE/server`:

```powershell
Copy-Item "5-MERN-REQUEST-WORKFLOW-EXERCISE/server/.env.example" "5-MERN-REQUEST-WORKFLOW-EXERCISE/server/.env"
```
