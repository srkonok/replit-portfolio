# MD Shahriar Rahman Portfolio

## Overview

This is a professional portfolio website for MD Shahriar Rahman, an AWS Cloud Engineer and Full Stack Developer. The application is built as a modern single-page application showcasing professional experience, skills, projects, achievements, and contact information. The website features a clean, elegant terminal-inspired dark theme that reflects the developer's technical background in DevOps and cloud engineering.

The portfolio includes sections for work experience, technical skills, notable projects, educational background, certifications, awards, a fully functional contact form with AWS SES email integration, and a comprehensive blog platform for sharing DevOps and cloud engineering insights. It's designed to provide a comprehensive view of the developer's professional profile with a refined, professional user interface.

## Recent Changes (January 2025)
- **Design Simplification**: Removed complex animations and effects for a cleaner, more elegant appearance
- **Email Integration**: Implemented AWS SES contact form with real email functionality using environment variables
- **Professional Polish**: Streamlined visual effects while maintaining the DevOps theme
- **Environment Configuration**: Email credentials now managed through .env file with proper variable names
- **Production Ready**: Contact system sends professional emails from "Shahriar Rahman" to srkonok20@gmail.com
- **Blog Platform**: Added comprehensive blog feature with PostgreSQL database for writing about cloud DevOps topics
- **Content Management**: Full CRUD blog management system with admin interface for creating and editing posts
- **Navigation Enhancement**: Updated navigation to include blog section with proper routing

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Custom component library built on Radix UI primitives with shadcn/ui design system
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API structure with `/api` prefix routing
- **Development Server**: Custom Vite integration for hot module replacement and seamless development experience

### Data Storage Solutions
- **Blog Database**: PostgreSQL database with Drizzle ORM for blog post management
- **Contact Form**: Email-based contact system using AWS SES
- **Portfolio Data**: Static content with dynamic contact and blog functionality
- **Database Integration**: Neon PostgreSQL for blog content storage and management

### Contact and Communication
- **Email Integration**: AWS SES SMTP for contact form submissions
- **Form Validation**: Client and server-side validation for contact forms
- **Email Templates**: Professional HTML email formatting for notifications

### Design System and Theming
- **Component Library**: shadcn/ui with Radix UI primitives for accessibility
- **Theme System**: CSS custom properties with dark mode support
- **Typography**: Inter font for UI text, JetBrains Mono for code/terminal elements
- **Icons**: Font Awesome for consistent iconography
- **Color Palette**: Terminal-inspired color scheme with GitHub dark theme influence

### Development and Build Process
- **Development**: Hot module replacement with Vite dev server
- **Type Checking**: Strict TypeScript configuration across client, server, and shared code
- **Asset Management**: Vite-based asset bundling and optimization
- **Code Organization**: Monorepo structure with shared schema and utilities

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **TypeScript**: Full TypeScript support with strict configuration
- **Vite**: Build tool and development server with React plugin

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with PostCSS
- **Radix UI**: Accessible component primitives for complex UI elements
- **shadcn/ui**: Pre-built component library with customizable design tokens
- **Font Awesome**: Icon library for consistent iconography
- **Google Fonts**: Inter and JetBrains Mono font families

### Backend and Database
- **Express.js**: Web application framework for Node.js
- **Drizzle ORM**: Type-safe ORM with PostgreSQL support
- **Neon Database**: Serverless PostgreSQL database provider
- **Connect-pg-simple**: PostgreSQL session store for Express sessions

### Development Tools
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management with validation
- **Zod**: Runtime type validation and schema definition
- **ESBuild**: Fast JavaScript bundler for production builds

### Replit Integration
- **Replit Dev Tools**: Development banner and Cartographer for Replit environment
- **Runtime Error Overlay**: Enhanced error reporting during development

### Form and Data Management
- **Date-fns**: Date manipulation and formatting utilities
- **Clsx**: Conditional className utility
- **Class Variance Authority**: Type-safe variant management for components