# OVERDRIVE - The Game Beyond the Score

An editorial IPL cricket intelligence dashboard built with React, TypeScript, Vite, React Router, Recharts, and an optional Express/PostgreSQL API.

## Project Screenshot

![OVERDRIVE full project screenshot](public/assets/project-screenshot.png)

## Features

- Editorial homepage with IPL news, match pulse, records, intelligence, and legends sections
- Match Centre with season and team filters
- Detailed match archive pages
- Searchable player directory and player profiles
- Career comparison view
- Franchise/team directory
- Overdrive Lab with batting, bowling, team, and situation analysis modules
- IPL season archive and timeline
- Legends Vault
- Searchable records and source register
- Responsive desktop, tablet, and mobile layouts

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- Recharts
- Express
- PostgreSQL with `pg`
- `dotenv` and CORS

## Getting Started

### Frontend

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

### Run Frontend and API

```bash
npm run dev:all
```

## Optional PostgreSQL API

The Express API and relational schema are available under `server/`.

```bash
cp .env.example .env
# Set DATABASE_URL in .env
npm run api
```

Apply the database schema:

```sql
\i server/schema.sql
```

Available API endpoints:

- `GET /api/health`
- `GET /api/players`
- `GET /api/teams`
- `GET /api/seasons`
- `GET /api/matches`

Without database credentials, the API reports `database_not_configured`. The React application continues to use the clearly labeled local demonstration data.

## Application Routes

| Route | Experience |
| --- | --- |
| `/` | Editorial homepage |
| `/matches` | Match Centre |
| `/matches/:id` | Match detail |
| `/players` | Player directory |
| `/players/:id` | Player profile |
| `/compare` | Player comparison |
| `/teams` | Franchise index |
| `/teams/:id` | Franchise detail |
| `/intelligence` | Overdrive Lab |
| `/archive` | IPL season archive |
| `/records` | Record book |
| `/legends` | Legends Vault |

## Project Structure

```text
src/
  App.tsx          React routes and application views
  main.tsx         React entry point
  styles.css       Responsive visual system
  data/ipl.ts      Demonstration IPL archive data
server/
  index.js         Express API
  schema.sql       PostgreSQL relational schema
public/
  assets/          Hero and brand assets
  favicon.svg
```

## Data Integrity

The application distinguishes match-level archive records from delivery-level data. It does not fabricate ball-by-ball scorecards, partnerships, fall-of-wickets, live commentary, or live scores.

Some player career totals are a curated demonstration index and must be reconciled with an authoritative statistical feed before production publication. The player-profile seasonal chart is explicitly labeled illustrative.

The local data layer is in `src/data/ipl.ts` and can be replaced with API-backed repositories. The PostgreSQL schema includes players, teams, seasons, matches, innings, deliveries, provenance, and verification timestamps for future licensed feed integration.
