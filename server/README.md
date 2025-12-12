# Server (Express)

## Setup

1. Install dependencies

```bash
npm install
```

2. Environment variables

Copy `.env.example` to `.env` and set `DATABASE_URL`, `JWT_SECRET`, etc.

3. Run migrations and seeds

```bash
npm run migrate
npm run seed
```

4. Run dev server

```bash
npm run dev
```

## Docker (local)

Start Postgres + server:

```bash
docker compose up --build
```

After the DB is up, run migrations/seeds (inside container or locally with env pointing to the DB).

## SQLite quick dev mode

If you don't have Postgres or Docker available you can run a quick dev server using SQLite:

```bash
# from server/
set USE_SQLITE=true
npm run migrate
npm run seed
npm run dev
```

This will create `dev.sqlite3` in the `server/` folder and run migrations/seeds against it.
