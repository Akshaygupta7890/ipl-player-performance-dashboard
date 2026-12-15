-- OVERDRIVE relational model. All provider-specific raw payloads should be retained
-- with provenance so corrected scorecards can be audited and re-imported.
CREATE TABLE teams (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, short_name TEXT UNIQUE NOT NULL,
  home_venue TEXT, active_from SMALLINT, active_to SMALLINT
);
CREATE TABLE players (
  id TEXT PRIMARY KEY, full_name TEXT NOT NULL, nationality TEXT,
  role TEXT, batting_style TEXT, bowling_style TEXT,
  active_roster BOOLEAN NOT NULL DEFAULT FALSE, updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE player_team_spells (
  player_id TEXT REFERENCES players(id), team_id TEXT REFERENCES teams(id),
  season_from SMALLINT, season_to SMALLINT, PRIMARY KEY(player_id, team_id, season_from)
);
CREATE TABLE seasons (
  year SMALLINT PRIMARY KEY, champion_team_id TEXT REFERENCES teams(id),
  runner_up_team_id TEXT REFERENCES teams(id), orange_cap_player_id TEXT REFERENCES players(id),
  orange_cap_runs INTEGER, purple_cap_player_id TEXT REFERENCES players(id),
  purple_cap_wickets INTEGER, team_count SMALLINT, source_url TEXT, verified_at TIMESTAMPTZ
);
CREATE TABLE venues (
  id BIGSERIAL PRIMARY KEY, name TEXT NOT NULL, city TEXT, country TEXT
);
CREATE TABLE matches (
  id TEXT PRIMARY KEY, season_year SMALLINT REFERENCES seasons(year), match_date DATE,
  stage TEXT, venue_id BIGINT REFERENCES venues(id), venue TEXT,
  team_a_id TEXT REFERENCES teams(id), team_b_id TEXT REFERENCES teams(id),
  team_a_score TEXT, team_b_score TEXT, result_text TEXT, player_of_match_id TEXT REFERENCES players(id),
  data_depth TEXT NOT NULL DEFAULT 'match_summary', source_url TEXT, verified_at TIMESTAMPTZ
);
CREATE TABLE innings (
  id BIGSERIAL PRIMARY KEY, match_id TEXT REFERENCES matches(id), innings_number SMALLINT,
  batting_team_id TEXT REFERENCES teams(id), bowling_team_id TEXT REFERENCES teams(id),
  total_runs INTEGER, wickets_lost SMALLINT, legal_balls SMALLINT, extras INTEGER,
  UNIQUE(match_id, innings_number)
);
CREATE TABLE deliveries (
  id BIGSERIAL PRIMARY KEY, innings_id BIGINT REFERENCES innings(id), over_number SMALLINT,
  ball_in_over SMALLINT, batter_id TEXT REFERENCES players(id), bowler_id TEXT REFERENCES players(id),
  batter_runs SMALLINT NOT NULL DEFAULT 0, extra_runs SMALLINT NOT NULL DEFAULT 0,
  total_runs SMALLINT NOT NULL DEFAULT 0, is_legal BOOLEAN NOT NULL DEFAULT TRUE,
  wicket_kind TEXT, player_out_id TEXT REFERENCES players(id), provider_delivery_id TEXT,
  UNIQUE(innings_id, over_number, ball_in_over, provider_delivery_id)
);
CREATE TABLE data_sources (
  id BIGSERIAL PRIMARY KEY, entity_type TEXT NOT NULL, entity_id TEXT NOT NULL,
  provider TEXT NOT NULL, source_url TEXT, retrieved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_verified_at TIMESTAMPTZ, license_note TEXT, raw_payload JSONB
);
CREATE INDEX deliveries_innings_over_idx ON deliveries(innings_id, over_number);
CREATE INDEX matches_season_date_idx ON matches(season_year, match_date DESC);
CREATE INDEX player_name_idx ON players USING GIN (to_tsvector('simple', full_name));
