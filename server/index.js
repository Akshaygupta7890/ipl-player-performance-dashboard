import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import pg from 'pg';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
const pool = process.env.DATABASE_URL ? new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : undefined }) : null;

app.get('/api/health', async (_req, res) => {
  if (!pool) return res.json({ status: 'ok', database: 'not_configured', mode: 'frontend_demo' });
  try { await pool.query('SELECT 1'); res.json({ status: 'ok', database: 'connected' }); }
  catch { res.status(503).json({ status: 'degraded', database: 'unavailable' }); }
});

const endpoints = [
  ['/api/players', 'SELECT id, full_name, nationality, role, batting_style, bowling_style FROM players ORDER BY full_name'],
  ['/api/teams', 'SELECT id, name, short_name, home_venue FROM teams ORDER BY name'],
  ['/api/seasons', 'SELECT year, champion_team_id, runner_up_team_id, orange_cap_player_id, orange_cap_runs, purple_cap_player_id, purple_cap_wickets FROM seasons ORDER BY year DESC'],
  ['/api/matches', 'SELECT id, season_year, match_date, stage, venue, team_a_id, team_b_id, team_a_score, team_b_score, result_text, data_depth FROM matches ORDER BY match_date DESC']
];
for (const [path, query] of endpoints) app.get(path, async (_req, res) => {
  if (!pool) return res.status(503).json({ error: 'database_not_configured', message: 'Set DATABASE_URL to enable the PostgreSQL API. The frontend remains available in curated demo mode.' });
  try { const { rows } = await pool.query(query); res.json({ data: rows, count: rows.length }); }
  catch (error) { console.error(`GET ${path}`, error.message); res.status(500).json({ error: 'query_failed' }); }
});

const port = Number(process.env.API_PORT || 4000);
app.listen(port, () => console.log(`OVERDRIVE API listening on :${port}`));
