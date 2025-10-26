# Fastbreak Event Dashboard

A full-stack sports event management application built with Next.js 15, TypeScript, and Supabase. Users can create, view, edit, and manage sports events with venue information.

🔗 **Live Demo:** [https://fastbreak-dashboard-six.vercel.app](https://fastbreak-dashboard-six.vercel.app)

## Tech Stack

**Meeting All Project Requirements:**

- ✅ **Framework:** Next.js 15+ (App Router)
- ✅ **Language:** TypeScript
- ✅ **Database:** Supabase (PostgreSQL)
- ✅ **Styling:** Tailwind CSS
- ✅ **UI Components:** Shadcn/ui
- ✅ **Deployment:** Vercel
- ✅ **Authentication:** Supabase Auth (Email)

**Additional Technologies:**

- **Form Handling:** React Hook Form with Zod validation
- **Icons:** Lucide React
- **Toast Notifications:** Sonner
- **State Management:** React Hooks

## Requirements Met

This project fulfills all technical requirements from the Fastbreak Developer Interview Challenge:

### Core Requirements ✅
- **Authentication:** Email sign up/login with Supabase Auth, protected routes, and logout functionality
- **Dashboard:** Event listing with search by name, filter by sport type, and responsive grid layout
- **Event Management:** Full CRUD operations - create, edit, and delete events with multiple venues
- **Server-Side Operations:** All database interactions use Server Actions (no client-side Supabase calls)
- **Type Safety:** Generic helpers for consistent error handling and type safety throughout
- **Shadcn Forms:** All forms use Shadcn Form component with react-hook-form
- **Styling:** Consistent Tailwind CSS styling with loading states and error handling
- **Toast Notifications:** Success/error feedback for all operations

### Architecture Highlights ✅
- Server Actions over API Routes (as specified)
- Server Components for data fetching
- Middleware for route protection
- Row Level Security (RLS) in Supabase
- Type-safe action responses

## Features

- 🔐 **Authentication** - Email authentication with Supabase Auth
- 📊 **Event Management** - Create, read, update, and delete sports events
- 🏟️ **Multiple Venues** - Support for multiple venues per event
- 🔍 **Search & Filter** - Real-time search by event name and filter by sport type
- 🎨 **Modern UI** - Responsive design with Tailwind CSS and Shadcn/ui components
- 🔒 **Protected Routes** - Middleware-based authentication and route protection
- 💾 **Server Actions** - All database operations handled server-side for security

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account and project
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/MDclassiccoder/fastbreak-dashboard.git
cd fastbreak-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Set up the database schema in Supabase SQL Editor:
```sql
-- Run the SQL schema from the project documentation
-- Creates events and venues tables with RLS policies
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure
```
fastbreak-dashboard/
├── actions/           # Server actions for events and auth
├── app/              # Next.js app router pages
│   ├── dashboard/    # Dashboard and event management
│   ├── login/        # Authentication pages
│   └── signup/
├── components/       # Reusable UI components
│   └── ui/          # Shadcn/ui components
├── lib/             # Utility functions and types
└── middleware.ts    # Route protection middleware
```

## Core Functionality

### Authentication
- Sign up with email and password
- Sign in with existing credentials
- Protected routes redirect to login when unauthenticated
- Session management with Supabase Auth

### Event Management
- **Create Events:** Add new sports events with multiple venues
- **View Events:** Dashboard displays all events in a responsive grid
- **Edit Events:** Update event details and venues
- **Delete Events:** Remove events with confirmation
- **Search:** Real-time filtering by event name
- **Filter:** Filter events by sport type

### Database Schema

**Events Table:**
- Event name, sport type, date/time, description
- User ID for ownership tracking
- Row Level Security (RLS) policies

**Venues Table:**
- Venue name and address
- Linked to events via foreign key
- Multiple venues per event support

## Deployment

The application is deployed on Vercel with automatic deployments from the main branch.

**Environment Variables on Vercel:**
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Author

**MDclassiccoder**
- GitHub: [@MDclassiccoder](https://github.com/MDclassiccoder)

---

Built using Next.js, TypeScript, and Supabase