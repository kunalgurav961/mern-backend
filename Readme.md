# MERN Backend — Day-wise Practice

Learning Node.js backend development step by step, one folder per day.

## Structure

| Folder | Topic | Port |
|--------|-------|------|
| `day 1` | Basic server with Node's built-in `http` module | 3000 |
| `day 2` | Express.js server, JSON middleware, GET/POST | 3000 |
| `day 3` | Express CRUD API with ES modules | 8000 |

`backend-day1.html` contains notes for Day 1.

## Run

```bash
cd "day 3"        # or "day 1" / "day 2"
npm install
node src/server.js
```

## Endpoints

**Day 1**
- `GET /` — hello message
- `GET /users` — list users

**Day 2**
- `GET /` — hello
- `GET /users` — list users
- `POST /create` — add user `{ username, password }`

**Day 3**
- `GET /` — health check
- `GET /users` — list users
- `POST /create` — add user `{ id, username, password }`
- `PUT /update/:id` — update user `{ username, password }`
- `DELETE /delete/:id` — delete user

> Data is stored in memory and resets when the server restarts.
