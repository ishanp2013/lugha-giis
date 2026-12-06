BEGIN;
-- Teacher studio: AI-drafted courses that a teacher reviews and publishes to students.
CREATE TABLE IF NOT EXISTS lugha.studio_courses (
 id TEXT PRIMARY KEY,
 owner TEXT NOT NULL REFERENCES lugha.users(id),
 title TEXT NOT NULL CHECK (char_length(title) BETWEEN 1 AND 100),
 grade INTEGER NOT NULL CHECK (grade BETWEEN 0 AND 12),
 status TEXT NOT NULL CHECK (status IN ('draft','published')),
 audience TEXT NOT NULL,
 json TEXT NOT NULL,
 created TEXT NOT NULL,
 updated TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_studio_courses_owner ON lugha.studio_courses(owner,updated);
CREATE INDEX IF NOT EXISTS idx_studio_courses_status ON lugha.studio_courses(status,updated);
ALTER TABLE lugha.studio_courses ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON lugha.studio_courses FROM PUBLIC, anon, authenticated;
COMMIT;
