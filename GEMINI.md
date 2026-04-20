# Afaq - Airline Management System

Afaq is a comprehensive full-stack monorepo application built to handle airline operations, flight tracking, reservations, and ticket management seamlessly for both customers and airline administrators.

## Project Structure & Architecture

The application relies on a modern TypeScript stack managed via `bun` workspaces, divided into four distinct packages:

### 1. Client (`/client`)
The customer-facing web application where public users can browse schedules, reserve tickets, and process bookings.
- **Stack**: React 19, Vite, Tailwind CSS v4, TanStack Router, TanStack Query (React Query), Zustand, Zod, React Hook Form.
- **Routing**: Features a robust file-based routing tree handling flight searches (`/flights`), the booking step-flow (`/book/$instanceId`), and displaying tickets/confirmations (`/confirmation`).

### 2. Admin (`/admin`)
A secure, internal dashboard granting airline staff full read/write management over the system's core database.
- **Stack**: Same cutting-edge foundation as the Client (React 19, Vite, Tailwind V4, TanStack stack).
- **Core Capabilities**: 
  - JWT-based Auth (`/login`)
  - Managing physical infrastructure (`/aircrafts`)
  - Scheduling standard routes (`/flights`) and physical flight occurrences (`/flight-instances`)
  - Handling reservations and accounting (`/bookings`, `/tickets`)

### 3. Server (`/server`)
The backend Node.js server provisioning the central API for both frontends.
- **Stack**: Node.js, TypeScript.
- **Architecture**: Separated into controllers/routes (`ticket.route.ts`, `flightInstance.route.ts`), domain services (`ticket.service.ts`), and database repositories (`flightInstance.repository.ts`).
- **Security**: Utilizes stateless JWT tokens for authenticating and authorizing requests.

### 4. Shared (`/shared`)
The glue keeping the monorepo strictly typed. Contains shared TypeScript interfaces such as `Flight` and `FlightInstanceWithDetails` that are identically imported into the `server`, `admin`, and `client` to prevent type mismatches.

## Infrastructure Highlights

- **State Management**: Globally managed by **Zustand** alongside **TanStack Query** for automatically caching, deduping, and invalidating API requests.
- **Forms & Validation**: Built defensively using `react-hook-form` connected to strict `zod` schema resolvers.
- **Vite & TanStack Plugins**: Fully integrated `@tanstack/router-plugin/vite` ensuring all parent/child router nodes compile flawlessly ahead-of-time.
