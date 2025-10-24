# Ecosina Grocery Tracker

## Overview

Ecosina is a grocery list management application that helps users track items they need for their next shopping trip. The application features a modern, organic design with pink accent colors and green wave aesthetic patterns. Users can add items through manual input or QR code scanning, manage quantities, categorize items across 7 categories (Fruit, Vegetable, Meat, Seafood, Dairy, Processed, Grain), and view suggested items for quick addition.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (single-page application with Home and NotFound routes)

**UI Component System**
- Shadcn/UI components built on Radix UI primitives for accessible, headless components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theming system with CSS variables for colors, spacing, and visual hierarchy
- Component aliases configured for clean imports (`@/components`, `@/lib`, `@/hooks`)

**State Management**
- TanStack Query (React Query) for server state management, caching, and synchronization
- Local React state (useState) for UI-specific state like modal open/close states
- No global state management library - relies on React Query's built-in caching

**Design System**
- Reference-based design approach following exact specifications from design_guidelines.md
- Pink/rose primary accent color scheme with green wave background patterns
- Brand identity: "Ecosina" logo prominently displayed
- Grid-based layout supporting up to 6 items on main view with preset positions
- Modal overlays for self-input and full-list views with backdrop blur effects

### Backend Architecture

**Server Framework**
- Express.js REST API with TypeScript
- Custom middleware for request logging and JSON body parsing with raw body capture
- Vite integration in development mode for HMR and SSR capabilities

**API Design**
- RESTful endpoints under `/api` namespace:
  - GET `/api/grocery-items` - Retrieve all items
  - POST `/api/grocery-items` - Create new item
  - PATCH `/api/grocery-items/:id` - Update existing item
  - DELETE `/api/grocery-items/:id` - Remove item
- Request/response validation using Zod schemas
- Consistent error handling with appropriate HTTP status codes

**Data Layer**
- Storage abstraction via `IStorage` interface allowing pluggable implementations
- In-memory storage (`MemStorage`) as default implementation using Map for item storage
- UUID-based item identification using crypto.randomUUID()
- Schema defined in shared directory for type safety across client/server

### Data Storage Solutions

**Database Configuration**
- Drizzle ORM configured for PostgreSQL via `@neondatabase/serverless`
- Schema defined using Drizzle's pgTable API with type inference
- Database migrations managed through drizzle-kit in `./migrations` directory
- Environment-based connection via `DATABASE_URL` environment variable

**Schema Design**
- `grocery_items` table with columns:
  - `id` (varchar, primary key, auto-generated UUID)
  - `name` (text, required)
  - `category` (text, required, constrained to 7 predefined categories)
  - `quantity` (integer, required, default 1, minimum 1)
- Type-safe schema exports using Drizzle Zod integration
- Shared schema types between client and server via `@shared/schema`

**Note**: Current implementation uses in-memory storage. Database integration is configured but not actively used in the runtime code.

### Authentication and Authorization

No authentication or authorization mechanisms are implemented. The application is designed as a single-user, local-first grocery tracking tool without user accounts or permissions.

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled component primitives (dialogs, dropdowns, checkboxes, selects, etc.)
- **Lucide React**: Icon library for UI elements (Camera, Edit, Plus, Minus, etc.)
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe variant API for component styling
- **cmdk**: Command menu component for search/filter interfaces

### Frontend Utilities
- **TanStack Query**: Data synchronization and caching
- **React Hook Form**: Form state management with `@hookform/resolvers` for validation
- **date-fns**: Date formatting and manipulation
- **embla-carousel-react**: Carousel/slider components
- **html5-qrcode**: QR code scanning functionality for mobile devices

### Backend Dependencies
- **Express**: Web server framework
- **Drizzle ORM**: Type-safe database toolkit with Zod integration
- **Neon Database Serverless**: PostgreSQL driver for serverless environments
- **Zod**: Schema validation library shared across client/server

### Build & Development Tools
- **Vite**: Build tool with plugins for React, runtime error overlay
- **TypeScript**: Type checking across entire stack
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **ESBuild**: JavaScript bundler for production server build
- **TSX**: TypeScript execution for development server

### Replit-Specific Integrations
- `@replit/vite-plugin-runtime-error-modal`: Development error overlay
- `@replit/vite-plugin-cartographer`: Code navigation (development only)
- `@replit/vite-plugin-dev-banner`: Development environment indicator

### Font Resources
- **Google Fonts**: Poppins font family (weights: 400, 500, 600, 700) loaded via CDN for consistent typography