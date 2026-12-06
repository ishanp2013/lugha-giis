BEGIN;
-- Admin console: school-wide switches and a small audit trail of administrator actions.
CREATE TABLE IF NOT EXISTS lugha.app_settings (
 key TEXT PRIMARY KEY,
 value TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS lugha.admin_log (
 at TEXT NOT NULL,
 admin TEXT NOT NULL,
 action TEXT NOT NULL,
 target TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_admin_log_at ON lugha.admin_log(at);
ALTER TABLE lugha.app_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE lugha.admin_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON lugha.app_settings FROM PUBLIC, anon, authenticated;
REVOKE ALL ON lugha.admin_log FROM PUBLIC, anon, authenticated;
COMMIT;
