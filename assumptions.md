# Assumptions

This document outlines all assumptions, design decisions, and technical choices made during development.

## General Assumptions

### Project Scope
- The application focuses on demonstrating core functionality: listing, filtering, and deleting posts
- Performance optimizations are implemented to showcase best practices, but may be simplified for production use
- The `.env` file is committed to the repository (as requested) for easier local setup, despite being a bad practice in production

### User Experience
- Users have unstable internet connections and travel frequently
- Users need to be able to browse posts even with poor connectivity
- The UI should provide visual feedback for all actions (loading states, errors, success)

## Technical Decisions

### Framework & Architecture
- **Next.js 16** with App Router is used for full-stack TypeScript development
- **Server Actions** are preferred over API Routes for better integration with React Server Components
- **Server-Side Rendering (SSR)** is used for the initial page load to improve performance
- **Client Components** are used only when interactivity is required (forms, modals, infinite scroll)

### Database & Data Management
- **SQLite** with Prisma ORM is used for simplicity and local development
- Database schema includes: Users, Posts, Companies, and Addresses (from JSONPlaceholder API structure)
- **`prisma db push`** is used instead of migrations for simplicity in Docker setup
- Database is seeded with data from JSONPlaceholder APIs during initial setup
- Only users who have posts are shown in the filter dropdown

### State Management & Caching
- **React Query (TanStack Query)** is used for:
  - Server state management
  - Automatic caching and background refetching
  - Optimistic updates for mutations
  - Error handling and retry logic
- **Cache strategy**: Stale-while-revalidate with 5-minute stale time
- **Infinite scroll** is implemented using `useInfiniteQuery` for efficient pagination

### Performance Optimizations
- **Pagination**: 20 posts per page (configurable via constants)
- **Lazy loading**: PostCard component is lazy-loaded to reduce initial bundle size
- **Server-side prefetching**: Initial page data is fetched on the server for better first-load performance
- **React Query caching**: Reduces redundant API calls and improves offline experience

### UI/UX Decisions
- **TailwindCSS** is used for styling
- **Modal dialogs** are used for:
  - Post deletion confirmation
  - Full post content viewing
- **Toast notifications** are used for error messages
- **Error banners** are used for persistent fetch errors with retry functionality
- **Loading skeletons** are used instead of spinners for better perceived performance (focusing on the fact that users would likely have poor network conditons)

### Testing
- **Vitest** is used as the test runner
- **React Testing Library** is used for component testing
- Tests are written for:
  - Core components (PostCard, PostsList)
  - Utility functions (truncateBody)
  - Data fetching functions
- Since this is a technical assessment, there's no focus on coverage here. Many components here likely could (and should) have unit tests.

### Docker & Deployment
- **Single-stage Dockerfile** is used for simplicity
- Database setup (migrations + seed) happens automatically when container starts

## Limitations & Trade-offs

### Known Limitations
- **SQLite**: Not suitable for high-concurrency production use, but sufficient for this assessment
- **No authentication**: Posts can be deleted by anyone (acceptable for a technical test)
- **No optimistic UI for deletion**: Posts are removed after successful server response
- **Simple error handling**: Production apps would need some error tracking
- **No rate limiting**: API calls are not rate-limited

## Future Improvements (Not Implemented)

If this were a production application, the following should be considered:
- User authentication and authorization
- Rate limiting and API security
- Better error tracking and handling in general
- Database connection pooling
- Comprehensive test coverage
- CI/CD pipeline (e.g. with Github Actions)
- Environment-specific configurations
- API documentation
- Input validation middleware
- Request/response logging

## Data Sources

- **Users API**: `https://jsonplaceholder.typicode.com/users`
- **Posts API**: `https://jsonplaceholder.typicode.com/posts`
- Data is fetched once during seeding and stored in the local SQLite database

## Browser Support

- Tested on Chrome 143.0.7499.169 for MacOS Tahoe. 
