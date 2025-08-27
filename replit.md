# Cobblefox Marketing Agency Website

## Overview

This is a modern React-based marketing agency website for Cobblefox, a brand-focused agency specializing in crowdfunding campaigns, D2C (Direct-to-Consumer), and B2B branding solutions. The website features a professional design with service showcases, portfolio work display, company information, and a contact form for lead generation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a **React SPA (Single Page Application)** architecture with:
- **React 18** with TypeScript for type safety and modern React features
- **Wouter** for lightweight client-side routing instead of React Router
- **Vite** as the build tool and development server for fast hot module replacement
- **Tailwind CSS** with custom CSS variables for consistent styling and theming
- **shadcn/ui** component library providing pre-built, accessible UI components
- **Radix UI** primitives for complex interactive components (dialogs, dropdowns, etc.)

### State Management
- **TanStack React Query** for server state management, caching, and API interactions
- **React Hook Form** with Zod validation for form state and validation
- Local component state using React hooks for UI-specific state

### Styling System
- **Tailwind CSS** with a custom design system using CSS custom properties
- **Class Variance Authority (CVA)** for creating consistent component variants
- **Raleway** font family for typography
- Custom color scheme with primary (purple) and secondary (orange/red) brand colors
- Responsive design with mobile-first approach

### Backend Architecture
- **Express.js** server providing API endpoints
- **TypeScript** for type safety across the full stack
- In-development mode: **Vite middleware integration** for seamless dev experience
- **Production**: Static file serving with Express

### Development Workflow
- **Hot Module Replacement (HMR)** in development via Vite
- **TypeScript compilation** checking without emitting files
- **ESBuild** for production server bundling
- **Shared types** between client and server via `/shared` directory

## External Dependencies

### UI and Styling
- **@radix-ui/* components** - Accessible, unstyled UI primitives
- **Tailwind CSS** - Utility-first CSS framework
- **class-variance-authority** - Component variant management
- **clsx** and **tailwind-merge** - Conditional class name utilities
- **Lucide React** - Icon library

### Forms and Validation
- **React Hook Form** - Performant form library
- **@hookform/resolvers** - Validation resolver integration
- **Zod** - Schema validation library
- **drizzle-zod** - Database schema to Zod schema conversion

### Data Fetching
- **@tanstack/react-query** - Server state management and caching

### Database (Configured but not actively used)
- **Drizzle ORM** - Type-safe SQL query builder
- **@neondatabase/serverless** - Serverless PostgreSQL client
- Database schema defined but currently using in-memory storage

### Development Tools
- **Vite** - Build tool and development server
- **@replit/vite-plugin-runtime-error-modal** - Development error overlay
- **tsx** - TypeScript execution for development server
- **esbuild** - Production bundling

### Routing and Navigation
- **Wouter** - Minimalist routing library for React

The architecture prioritizes developer experience, type safety, performance, and maintainability while providing a solid foundation for a marketing agency website with room for future enhancements like database integration and advanced features.