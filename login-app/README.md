# Login App (React + Express)

Simple login application with:
- React frontend (`frontend`)
- Node.js + Express backend (`backend`)
- `POST /login` credential validation
- Welcome page redirect on success
- Error handling on invalid credentials
- Remember username for future logins

## Default Credentials
- Username: `admin`
- Password: `admin`

## Project Structure

```
login-app/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── .env.example
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js
        ├── Login.js
        ├── Welcome.js
        ├── index.js
        └── styles.css
```

## Run Locally

### 1) Install Node.js
Install Node.js LTS from https://nodejs.org (includes `npm`).

### 2) Backend
```bash
cd backend
copy .env.example .env
npm install
npm start
```
Backend runs on `http://localhost:5000`.

### 3) Frontend
```bash
cd frontend
copy .env.example .env
npm install
npm start
```
Frontend runs on `http://localhost:3000`.

## API
### `POST /login`
Request body:
```json
{
  "username": "admin",
  "password": "admin"
}
```

Responses:
- `200` Login successful
- `400` Username/password missing
- `401` Invalid credentials
- `429` Too many login attempts (rate limited)
