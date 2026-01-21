# Streaver Blog

A modern blog application built with Next.js, TypeScript, Prisma, and React Query. Features include post listing, filtering by author, infinite scroll pagination, post deletion, and optimized handling for unstable internet connections.

## Features

- 📝 **Post Management**: List, view, and delete posts
- 🔍 **Filtering**: Filter posts by author (userId)
- ♾️ **Infinite Scroll**: Efficient pagination with lazy loading
- 💾 **Offline Support**: Cache-first strategy with React Query
- 🗑️ **Post Deletion**: Delete posts with confirmation modal
- ⚠️ **Error Handling**: Comprehensive error handling with user-friendly messages
- 🎨 **Modern UI**: Beautiful, responsive design with dark mode support

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: SQLite with Prisma ORM
- **State Management**: React Query (TanStack Query)
- **Styling**: TailwindCSS
- **Testing**: Vitest + React Testing Library

## Prerequisites

- Node.js 20 or higher
- pnpm (or npm/yarn)
- Docker (optional, for containerized deployment)

## Getting Started

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd streaver-blog
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env and set DATABASE_URL
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma Client
   pnpm prisma generate

   # Run migrations
   pnpm db:migrate

   # Seed the database
   pnpm db:seed
   ```

5. **Start the development server**
   ```bash
   pnpm dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in UI mode
pnpm test:ui

# Run tests with coverage
pnpm test:coverage
```

## Docker Deployment (One Command Setup)

### Quick Start - Everything in One Command

```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="file:./prisma/data/prod.db" \
  -v $(pwd)/prisma/data:/app/prisma/data \
  $(docker build -q .)
```

This single command will:
1. Build the Docker image
2. Run database migrations
3. Seed the database with data from JSONPlaceholder APIs
4. Start the production server

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Alternative: Build and Run Separately

```bash
# Build the image
docker build -t streaver-blog .

# Run the container
docker run -p 3000:3000 \
  -e DATABASE_URL="file:./prisma/data/prod.db" \
  -v $(pwd)/prisma/data:/app/prisma/data \
  streaver-blog
```

### What Happens Automatically

**During Docker build:**
- ✅ Dependencies are installed
- ✅ Prisma Client is generated
- ✅ Next.js application is built for production

**When container starts (automatic setup):**
- ✅ Database schema is pushed (`prisma db push`) - creates all tables from schema
- ✅ Database is seeded with data from:
  - `https://jsonplaceholder.typicode.com/users`
  - `https://jsonplaceholder.typicode.com/posts`
- ✅ Production server starts on port 3000

**No manual setup required!** Everything is automated.

### Environment Variables

The `DATABASE_URL` is required. You can:

**Option 1: Pass as environment variable**
```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="file:./prisma/data/prod.db" \
  -v $(pwd)/prisma/data:/app/prisma/data \
  streaver-blog
```

**Option 2: Use `.env` file**
```bash
docker run -p 3000:3000 \
  --env-file .env \
  -v $(pwd)/prisma/data:/app/prisma/data \
  streaver-blog
```

The `.env` file should contain:
```env
DATABASE_URL="file:./prisma/data/prod.db"
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── posts/             # Posts listing page
│   └── api/               # API routes (if needed)
├── components/            # React components
│   ├── posts/            # Post-related components
│   ├── ui/               # Reusable UI components
│   └── layout/           # Layout components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions and services
│   ├── actions.ts        # Server Actions
│   ├── posts.ts          # Post data access layer
│   └── prisma.ts         # Prisma client
├── providers/            # React context providers
├── types/                # TypeScript type definitions
└── test/                 # Test utilities
```

## Key Features Implementation

### Infinite Scroll Pagination
- Uses React Query's `useInfiniteQuery`
- Intersection Observer for automatic loading
- 20 posts per page (configurable)

### Cache Strategy
- React Query handles caching automatically
- Stale-while-revalidate pattern
- 5-minute stale time

### Error Handling
- Error banner for fetch errors
- Toast notifications for action errors
- Retry functionality for failed requests

### Server-Side Rendering
- First page rendered on server for better performance
- Subsequent pages loaded client-side
- Optimal balance between SSR and client-side interactivity

## Database Schema

- **Users**: User information
- **Posts**: Blog posts with user relationship
- **Companies**: Company information
- **Addresses**: User addresses

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm test` - Run tests
- `pnpm lint` - Run ESLint
- `pnpm db:migrate` - Run database migrations
- `pnpm db:seed` - Seed the database

## License

This project is part of a technical assessment.
