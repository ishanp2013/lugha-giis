BEGIN;
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('lugha-pronunciation', 'lugha-pronunciation', false, 1500000, ARRAY['audio/mpeg','audio/wav'])
ON CONFLICT (id) DO NOTHING;
CREATE TABLE IF NOT EXISTS lugha.course_pronunciations (
 id TEXT PRIMARY KEY,
 course TEXT NOT NULL REFERENCES lugha.teacher_courses(id),
 item TEXT NOT NULL,
 phrase TEXT NOT NULL,
 mime TEXT NOT NULL CHECK (mime IN ('audio/mpeg','audio/wav')),
 UNIQUE(course,item)
);
ALTER TABLE lugha.course_pronunciations ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON lugha.course_pronunciations FROM PUBLIC, anon, authenticated;
COMMIT;
