# Turf Booking Platform

A web application for finding and booking sports turfs. Players can discover available venues and manage their bookings, turf owners can manage venues and reservations, and administrators can oversee user accounts.

## Problem

Finding an available sports turf and coordinating a reservation can require players to contact venues individually, while turf owners need a reliable way to manage listings and incoming bookings. This platform brings turf discovery, slot availability, booking, payments, and reservation management into one role-based application.

## Live applications

- **Frontend:** [turf-booking-project-frontend.vercel.app](https://turf-booking-project-frontend.vercel.app/)
- **Backend API:** [turf-booking-project-backend.vercel.app](https://turf-booking-project-backend.vercel.app/)

The frontend communicates with the backend through its REST API. The backend source code is not part of this frontend repository, so its implementation framework and database are not specified here.

## User roles

| Role | What they can do |
| --- | --- |
| **Player** | Browse turfs, view turf details and available slots, create bookings, make payments, and view personal bookings. |
| **Owner** | Create and manage turfs, view bookings for their turfs, and update booking completion status. |
| **Admin** | View the admin dashboard and manage user accounts, including activating or banning users. |

## Features

- Browse turf listings and view individual turf details.
- Check a turf's available slots for a selected date.
- Register and sign in with role-based access to dashboards.
- Create bookings, view booking history, and initiate payments.
- Give turf owners tools to create, edit, and remove turfs and manage reservations.
- Give admins a user-management dashboard with account status controls.
- Protect role-specific dashboard routes so users access only the relevant tools.

## Tech stack

### Frontend

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- TanStack Query for server-state management
- TanStack Form and Zod for forms and validation
- `ofetch` for REST API requests

### Backend integration

- REST API hosted on Vercel
- The API base URL is configured with `NEXT_PUBLIC_BASE_URL`.
- The backend framework and database are not documented because this repository contains only the frontend.

## Admin login

1. Open the [login page](https://turf-booking-project-frontend.vercel.app/login).
2. Select the **Admin** role.
3. Sign in with an admin account provisioned for the deployed application.

Admin credentials are not published in this repository. Request the current credentials from the project owner; do not commit them to source control or this README.

## Design decision

**Separate dashboards and navigation by role.** Players, owners, and admins have different responsibilities, so the app gives each role a focused dashboard and protects those routes with role checks. This keeps relevant actions easy to find and prevents users from navigating into workflows that do not belong to their role.
