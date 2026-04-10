# Maeve

A modern, high-performance full-stack project management application built with Next.js 14, TypeScript, and PostgreSQL.

## Tech Stack

- **Framework:** Next.js 14 (App Router, Turbopack)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + Radix UI primitives
- **Database:** PostgreSQL + Prisma ORM
- **Auth:** NextAuth.js (GitHub, Google)
- **Testing:** Vitest (unit) + Playwright (e2e)
- **Deployment:** Docker + Docker Compose

## Getting Started

### Prerequisites

- Node.js >= 20
- PostgreSQL (or use Docker Compose)

### Setup

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start PostgreSQL (if using Docker)
docker compose up db -d

# Run database migrations
npm run db:migrate

# Seed the database (optional)
npm run db:seed

# Start the dev server (with Turbopack)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Docker

```bash
# Run the entire stack
docker compose up --build
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript type checking |
| `npm run test` | Run unit tests |
| `npm run test:coverage` | Run tests with coverage |
| `npm run test:e2e` | Run Playwright e2e tests |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:studio` | Open Prisma Studio |

## Project Structure

```
src/
├── app/                  # Next.js App Router
│   ├── api/              # API routes
│   ├── auth/             # Auth pages
│   ├── dashboard/        # Dashboard pages
│   └── layout.tsx        # Root layout
├── components/           # React components
│   └── ui/               # Reusable UI components
├── lib/                  # Shared utilities
│   ├── auth.ts           # NextAuth configuration
│   ├── prisma.ts         # Prisma client singleton
│   ├── utils.ts          # Utility functions
│   └── validations.ts    # Zod schemas
├── types/                # TypeScript type definitions
└── __tests__/            # Unit tests
prisma/
├── schema.prisma         # Database schema
└── seed.ts               # Seed data
e2e/                      # Playwright e2e tests
```

## Performance Optimizations

- **Turbopack** for instant HMR in development
- **Optimized package imports** via Next.js config
- **Font optimization** with `next/font` (swap display)
- **Image optimization** with AVIF/WebP formats
- **Multi-stage Docker build** for minimal production image
- **Security headers** configured by default
- **Dark mode** with zero-flash theme switching

## License

[Apache 2.0](LICENSE)
