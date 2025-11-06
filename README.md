# SmartOps Backend (GitHub-ready)

Node.js + Express + Prisma (SQLite) backend for SmartOps.
- JWT auth with roles: **ADMIN / MANAGER / STAFF**
- Checklist templates & runs (history/audit)
- Local uploads (Multer) served from `/uploads`

## Local dev
```bash
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```
Open `http://localhost:3000/health`

### Seed users
- admin@smartops.local / password123
- manager@smartops.local / password123
- staff@smartops.local / password123

## Deploy on Railway
- New Project → Upload ZIP or connect GitHub repo
- Environment Variables:
```
PORT=3000
JWT_SECRET=smartops_secret_key
UPLOAD_DIR=./uploads
DATABASE_URL="file:./dev.db"
```
- Start command: `npm run start:prod` (already set in `railway.json`)

> **Note**: SQLite on Railway is for demos (ephemeral). For production, switch to PostgreSQL and update `DATABASE_URL`.

## API
- `GET /health`
- `POST /api/auth/login`
- `GET /api/checklists/templates`
- `POST /api/checklists/templates` (ADMIN/MANAGER)
- `POST /api/checklists/submit`
- `GET /api/checklists/runs`
- `POST /api/uploads` (form-data `file`) → returns `{ url }`
