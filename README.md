# 📝 Notist

A collaborative note-taking application inspired by Google Keep.

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite, Mantine v9, TailwindCSS v4 |
| **Backend** | NestJS 11, WebSockets (Socket.IO) |
| **Database** | PostgreSQL 18 (Supabase), Prisma 7 |
| **Validation** | Zod 4 |

## Project Structure

```
notist/
├── frontend/    # React + Vite client application
├── backend/     # NestJS API server
├── .env.example # Environment variables template
└── package.json # Monorepo workspace config
```

## Getting Started

### Prerequisites

- Node.js >= 20
- npm >= 10
- A Supabase project (for PostgreSQL database)

### Installation

```bash
# Install all dependencies (both frontend and backend)
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your Supabase credentials
```

### Development

```bash
# Run both frontend and backend concurrently
npm run dev

# Or run individually
npm run dev:frontend   # http://localhost:5173
npm run dev:backend    # http://localhost:3000
```

### Database

```bash
# Generate Prisma client
cd backend && npx prisma generate

# Run migrations
cd backend && npx prisma migrate dev
```

## Planned Features

- ✏️ Create notes (text & list)
- 📌 Pin notes
- ✏️ Edit notes
- 👥 Real-time collaborative editing
- 🔔 Note reminders
- 🏷️ Labels
- 🗄️ Archive notes
- 🗑️ Delete notes
