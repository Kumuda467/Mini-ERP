# MINI-ERP

Construction Mini ERP & Finance - fullstack prototype.

See `server/` and `client/` for backend and frontend code.

## Quick start

1. Backend:
   - cd server
   - npm install
   - set environment variables (see `.env.example`)
   - npm run migrate && npm run seed
   - npm run dev

      Once running, API docs are available at: http://localhost:5000/api/docs (if `swagger-ui-express` is installed)

2. Frontend:
   - cd client
   - npm install
   - npm start

## Structure

- /server - Express backend, migrations, controllers, routes
- /client - React frontend (create-react-app)

For full details see `server/README.md` and `client/README.md`.