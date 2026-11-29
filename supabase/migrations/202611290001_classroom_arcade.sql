BEGIN;
CREATE TABLE IF NOT EXISTS lugha.classroom_arcade (
 assignment TEXT PRIMARY KEY REFERENCES lugha.assignments(id),
 questions TEXT NOT NULL CHECK (jsonb_typeof(questions::jsonb) = 'array')
);
CREATE TABLE IF NOT EXISTS lugha.classroom_arcade_runs (
 run_id TEXT PRIMARY KEY REFERENCES lugha.arcade_runs(id),
 assignment TEXT NOT NULL REFERENCES lugha.classroom_arcade(assignment),
 completed_at TEXT,
 score INTEGER CHECK (score >= 0),
 accuracy INTEGER CHECK (accuracy BETWEEN 0 AND 100)
);
CREATE INDEX IF NOT EXISTS idx_classroom_arcade_assignment ON lugha.classroom_arcade_runs(assignment);
ALTER TABLE lugha.classroom_arcade ENABLE ROW LEVEL SECURITY;
ALTER TABLE lugha.classroom_arcade_runs ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON lugha.classroom_arcade, lugha.classroom_arcade_runs FROM PUBLIC, anon, authenticated;
COMMIT;
