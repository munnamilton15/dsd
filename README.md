# bSafe — Women Safety & Emergency Assistance Platform

bSafe is a production-ready Next.js 14 App Router application for one-tap SOS alerts, real-time volunteer dispatch, emergency contacts, safe-zone mapping, and admin incident management.

## Stack

- Next.js 14 App Router, React 18, Tailwind CSS, shadcn/ui-style primitives
- MongoDB Atlas with Mongoose ODM
- NextAuth.js Credentials provider with JWT sessions and role-based guards
- Leaflet + OpenStreetMap for free maps
- Socket.IO custom server for live alerts and location sharing
- Cloudinary profile-photo uploads through `/api/profile`

## Environment

Create `.env.local`:

```bash
NEXTAUTH_SECRET=replace-with-a-long-random-secret
NEXTAUTH_URL=http://localhost:3000
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster.example.mongodb.net/bsafe
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Install and run

```bash
npm install
npm run seed
npm run dev
```

Open <http://localhost:3000>.

## Seeded logins

All seeded accounts use `Password123!`.

- Admin: `admin@bsafe.local`
- Volunteer: `volunteer1@bsafe.local`
- User: `user1@bsafe.local`

## Key routes

- `/` landing page
- `/auth/login`, `/auth/register`
- `/dashboard`, `/dashboard/history`, `/dashboard/profile`
- `/volunteer`, `/volunteer/profile`
- `/admin`, `/admin/users`, `/admin/volunteers`, `/admin/alerts`, `/admin/safezones`

## Real-time behavior

Run the app with `npm run dev` or `npm start` so `server.js` wraps Next.js with Socket.IO at `/api/socket`.

- Users emit `alert:new` after SOS creation.
- Volunteers join the volunteer room and receive incoming SOS cards.
- Accepted alerts join an alert room for `location:update` events every 10 seconds.
- Resolving an incident emits `alert:resolved` to users and volunteers.

## Deployment notes

The app includes `vercel.json` and the Next.js application is Vercel-ready. Socket.IO custom servers require a persistent Node host; for Vercel deployments, use a managed Socket.IO-compatible realtime service or deploy the included `server.js` on a Node platform.
