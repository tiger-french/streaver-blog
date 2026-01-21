# Streaver Blog

A blog application built with Next.js, TypeScript, Prisma, and React Query. Features include post listing, filtering by author, infinite scroll pagination, post deletion, and optimized handling for unstable internet connections.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: SQLite with Prisma ORM
- **State Management**: React Query (TanStack Query)
- **Styling**: TailwindCSS
- **Testing**: Vitest + React Testing Library

## Prerequisites

- Docker (optional, for containerized deployment)
- (For development) Node.js 20 or higher
- (For development) pnpm (or npm/yarn)

## Getting Started

### Docker Deployment

**Step 1: Build the Docker image**
```bash
docker build -t streaver-blog .
```

**Step 2: Run the container**
```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="file:./prisma/data/prod.db" \
  -v $(pwd)/prisma/data:/app/prisma/data \
  streaver-blog
```

When the container starts, it will automatically:
1. Push database schema (create/update tables)
2. Seed the database with data from JSONPlaceholder APIs
3. Start the production server

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Local Development

Note these steps have been tested on a MacBook Pro (on Tahoel 26.1) only.

1. **Clone the repository**
   ```bash
   git clone git@github.com:tiger-french/streaver-blog.git
   cd streaver-blog
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up the database**
   ```bash
   # Generate Prisma Client
   pnpm prisma generate

   # Push database schema (creates tables)
   pnpm prisma db push

   # Seed the database
   pnpm db:seed
   ```

4. **Start the development server**
   ```bash
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Running Tests

```bash
# Run all tests
pnpm test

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

## Database Schema

The database schema file and seeding script can be found at the prisma folder in the root of this project.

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
- `pnpm prisma db push` - Push database schema (creates/updates tables)
- `pnpm db:seed` - Seed the database
