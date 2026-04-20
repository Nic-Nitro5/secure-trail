# Secure Trail

A classified ping transmission system built with **Next.js 16**, **Tailwind CSS v4**, and JWT-based authentication.

## Features

- **Authentication** - Sign up / log in with hashed passwords (PBKDF2 via Web Crypto API) and stateless JWT sessions stored in an httpOnly cookie
- **Send Ping** - Transmit a new ping with random coordinates, or reply to your latest ping to extend the trail
- **Trail system** - Pings can have a `parentId` linking them into a family
- **Dashboard** - Latest 3 pings at a glance with quick-action links
- **All Pings** - Full transmission log in a sortable table showing trail relationships

## Setup

### Prerequisites

- Node.js ≥ 20.9
- Yarn Berry (This is what im using, feel free to setup another package manager)

### Install & Run

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) - you'll be redirected to `/login`.

### Environment Variables

Copy `.env.template` set a strong secret before deploying:

```bash
JWT_SECRET=your-long-random-secret-here
```

## API Routes

| Method | Route               | Description                                     |
| ------ | ------------------- | ----------------------------------------------- |
| `POST` | `/api/auth/signup`  | Create account + set session cookie             |
| `POST` | `/api/auth/login`   | Authenticate + set session cookie               |
| `POST` | `/api/auth/logout`  | Clear session cookie                            |
| `GET`  | `/api/pings`        | All pings for the current user                  |
| `POST` | `/api/pings`        | Create a new ping (optional `parentId` in body) |
| `GET`  | `/api/pings/latest` | Latest 3 pings                                  |
| `POST` | `/api/pings/:id`    | Reply to a specific ping (trail creation)       |

All `/api/pings` routes require authentication (401 if unauthenticated).

## Storage

Uses an **in-memory store** (module-level `Map` objects) - data resets on server restart. Suitable for development. **NO PERMANENT DATA PERSISTANCE**

## Stack

- **Next.js 16** - App Router, Route Handlers, Server Components
- **React 19** - Server Actions, async params/cookies
- **Tailwind CSS v4** - Utility-first styling, zero custom CSS (on purpose -> tailwind for the W)
- **jose** - JWT signing/verification (edge-compatible -> requires proper testing)
- **Web Crypto API** - PBKDF2 password hashing, no native deps
