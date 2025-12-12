# Client (React)

## Setup

1. cd client
2. npm install
3. npm start

Notes:
- The client expects the backend at `http://localhost:5000/api` unless `REACT_APP_API_URL` is set.
- Use the seeded admin user: `admin@example.com` / `adminpass` to log in locally.

## Structure

- /src/components - reusable UI
- /src/pages - Dashboard, Admin, Finance
- /src/services - axios API wrappers
- /src/context - auth context
