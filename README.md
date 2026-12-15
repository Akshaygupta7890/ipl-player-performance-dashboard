# OVERDRIVE

### The Game Beyond the Score

OVERDRIVE is an editorial IPL cricket intelligence platform for exploring match archives, player performance, franchise records, season history, player comparisons, and the IPL data narrative.

It uses a premium sports-newsroom visual system with sharp editorial layouts, restrained chartreuse accents, tabular match data, and responsive match and player interfaces.

## Preview

### Homepage

![OVERDRIVE homepage](public/assets/homepage-desktop.png)

### Match Centre

![OVERDRIVE Match Centre](public/assets/matches-desktop.png)

### Player Intelligence

![OVERDRIVE Player Intelligence](public/assets/players-desktop.png)

### Overdrive Lab

![OVERDRIVE Intelligence Lab](public/assets/intelligence-desktop.png)

### IPL Archive

![OVERDRIVE IPL Archive](public/assets/archive-desktop.png)

### Legends Vault

![OVERDRIVE Legends Vault](public/assets/legends-desktop.png)

### Mobile Homepage

![OVERDRIVE mobile homepage](public/assets/homepage-mobile.png)

### Full Project Capture

![OVERDRIVE full project screenshot](public/assets/project-screenshot.png)

## Core Features

- Editorial IPL homepage with match pulse and record highlights
- Match Centre with season and team filters
- Match detail views with archive-level result information
- Searchable player directory with sorting and role/team filters
- Detailed player profiles and career statistics
- Interactive player head-to-head comparison
- Franchise directory and franchise detail views
- Overdrive Lab batting, bowling, team, and situation analysis
- Season archive and historical timeline
- Legends Vault with featured player profiles
- Searchable record book and data source register
- Global player, team, and season search
- Responsive desktop, tablet, and mobile layouts

## Technology

- React
- TypeScript
- Vite
- React Router
- Recharts
- Express
- PostgreSQL-ready schema using `pg`
- `dotenv` and CORS

## Getting Started

### Requirements

- Node.js 20 or newer
- npm
- Optional: PostgreSQL for API-backed data

### Install and run

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`.

### Production build

```powershell
npm run build
npm run preview
```

### Run frontend and API together

```powershell
npm run dev:all
```

## Application Routes

| Route | View |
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

## Optional PostgreSQL API

The API and schema are available under [server/](server/).

Create a local environment file:

```powershell
Copy-Item .env.example .env
```

Set `DATABASE_URL` in `.env`, then apply [server/schema.sql](server/schema.sql) to PostgreSQL.

Start the API:

```powershell
npm run api
```

Available endpoints:

- `GET /api/health`
- `GET /api/players`
- `GET /api/teams`
- `GET /api/seasons`
- `GET /api/matches`

The frontend remains usable without database credentials and clearly identifies the local demonstration archive.

## Project Structure

```text
src/
  App.tsx          Application routes and views
  main.tsx         React entry point
  styles.css       Responsive visual system
  data/ipl.ts      Structured local demonstration data
server/
  index.js         Express API
  schema.sql       PostgreSQL schema
public/
  assets/          Brand, hero, and README screenshots
  favicon.svg      Browser icon
```

## Data Integrity

OVERDRIVE distinguishes historical archive records from live or ball-by-ball data. It does not fabricate live scores, match commentary, partnerships, fall-of-wicket records, or delivery-level analytics.

Where the local dataset is demonstrative or cannot provide match-level depth, the interface explicitly labels it as an archive entry or illustrative series. Career totals and future-season records should be reconciled with an official statistical feed before publication.

The centralized [src/data/ipl.ts](src/data/ipl.ts) data module can be replaced by API-backed repositories. The [server/schema.sql](server/schema.sql) includes players, teams, seasons, matches, innings, deliveries, provenance, and verification timestamps for licensed-feed integration.

## License

This project is provided for educational and portfolio use. Verify cricket statistics and obtain appropriate image, data, and API rights before commercial publication.
