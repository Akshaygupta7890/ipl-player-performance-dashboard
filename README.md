# OVERDRIVE — The Game Beyond The Score

An editorial IPL cricket intelligence frontend built with React, TypeScript, Vite, React Router and Recharts.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Included experiences

- Editorial newsroom homepage and custom OVERDRIVE identity
- Match Centre with season/team filters and match detail records
- Searchable player index, player profile views and career comparison
- Franchise directory
- Overdrive Lab with batting/bowling/team/situation modules
- IPL season archive and interactive season timeline
- Legends Vault
- Searchable record book and source register
- Responsive desktop/tablet/mobile layouts

## Data integrity

The application intentionally distinguishes match-level archive records from delivery-level data. It does not invent ball-by-ball scorecards, partnerships, fall-of-wickets, live commentary or live scores. Some player career totals are a curated demonstration index and must be reconciled against an authoritative statistical feed before production publication. The player-profile seasonal chart is explicitly labeled illustrative. The app's data layer lives in `src/data/ipl.ts` and can be replaced with API-backed repositories.

## Future integration

- Add a Node/Express API and PostgreSQL schema for players, teams, seasons, matches, innings and deliveries.
- Keep provider credentials server-side; see `.env.example`.
- Populate the ball-by-ball table from a licensed/authorized feed before enabling phase, chase and over analysis.
- Replace curated demonstration totals with source-attributed, timestamped records.

## Source register

The UI links to the IPL season winners and award references used to seed the historical archive. Review `src/data/ipl.ts` before production use; the project is a frontend-first implementation, not a licensed live data provider.

## Optional PostgreSQL API

The Express API and relational schema are scaffolded under `server/`.

```bash
cp .env.example .env
# Set DATABASE_URL, then apply server/schema.sql to your PostgreSQL database.
npm run api
```

The API exposes `/api/health`, `/api/players`, `/api/teams`, `/api/seasons` and `/api/matches`. Without database credentials it reports `database_not_configured`; the React experience continues using the clearly labeled local demonstration dataset. The schema includes innings, deliveries, provenance and verification timestamps so ball-by-ball analytics can be enabled only after a licensed feed is imported.
