# CityPulse — Smart City Operations Dashboard

A responsive React dashboard concept for city traffic monitoring, public transport analytics, civic issue reporting and city-zone operations.

## Stack
- React + JavaScript (ES6+)
- Vite
- Tailwind CSS
- React Router DOM
- Recharts
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Demo access
The login screen offers two demo roles: **Administrator** and **City user**. No password is required. The session, civic issue records and traffic corridor data are persisted in browser LocalStorage.

## Main routes
- `/` — City overview
- `/traffic` — Traffic monitoring and corridor filtering
- `/transit` — Public transport performance analytics
- `/issues` — Civic issue reporting, status updates and deletion
- `/map` — Illustrative city-zone status view
- `/admin` — Platform and service overview

## Notes
This is a frontend portfolio demonstration. All operational data is sample/simulated data; it is not connected to live Chennai traffic, MTC, Metro, municipal or sensor APIs. Authentication is a client-side demo and is not production security. The city-zone graphic is illustrative, not a navigational map.
