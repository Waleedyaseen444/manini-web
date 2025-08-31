# Overview

This is a full-stack web application for Manini Pay, a Pacific Islands-focused payment platform. The application provides early access signup, contact forms, community stories, and showcases payment solutions for the Pacific region. It features a modern React frontend with Express.js backend, built with TypeScript and designed for the Pacific Islands market.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for build tooling
- **Routing**: Wouter for client-side routing with pages for Home, Money Movement, and Contact
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **UI Framework**: Radix UI components with shadcn/ui component library for accessible, customizable components
- **Styling**: Tailwind CSS with custom Pacific-themed color palette and CSS variables for theming
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Framework**: Express.js with TypeScript for REST API endpoints
- **Data Layer**: Drizzle ORM with PostgreSQL database schema for type-safe database operations
- **Storage Strategy**: Implements storage interface pattern with both memory storage (development) and database storage options
- **API Design**: RESTful endpoints for contact submissions, early access signups, and community stories
- **Error Handling**: Centralized error handling middleware with structured error responses

## Database Schema
- **Users Table**: Basic user management with username/password authentication
- **Contact Submissions**: Captures contact form data with submission types (early_access, partnership, general)
- **Early Access Signups**: Dedicated table for early access user registration with email uniqueness
- **Community Stories**: User-generated content with privacy controls and moderation flags

## Development Environment
- **Build System**: Vite for frontend bundling with hot module replacement in development
- **Database Migrations**: Drizzle Kit for schema management and database migrations
- **Environment Configuration**: Environment-based configuration for database connections and API endpoints
- **Development Server**: Concurrent frontend and backend development with proxy configuration

# External Dependencies

## Database Services
- **PostgreSQL**: Primary database using Neon serverless PostgreSQL for production deployment
- **Connection Management**: Uses @neondatabase/serverless for optimized serverless database connections

## UI and Component Libraries
- **Radix UI**: Complete set of unstyled, accessible UI primitives for building design systems
- **Lucide React**: Icon library providing consistent iconography throughout the application
- **Tailwind CSS**: Utility-first CSS framework with custom configuration for Pacific branding

## Form and Validation
- **React Hook Form**: Performance-focused form library with minimal re-renders
- **Zod**: TypeScript-first schema validation for runtime type checking and form validation
- **@hookform/resolvers**: Integration layer between React Hook Form and Zod validation

## Development Tools
- **TypeScript**: Static type checking across the entire application stack
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing for Tailwind CSS compilation and optimization

## Third-party Integrations
- **Google Fonts**: Custom font loading for Inter font family
- **Replit Integration**: Development environment integration with Replit-specific tooling and error handling
- **Date-fns**: Utility library for date formatting and manipulation

## Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions, providing persistent user sessions across server restarts