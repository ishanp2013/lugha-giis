BEGIN;
CREATE TABLE IF NOT EXISTS lugha.teacher_courses (
 id TEXT PRIMARY KEY,
 teacher TEXT NOT NULL REFERENCES lugha.users(id),
 title TEXT NOT NULL CHECK (char_length(title) BETWEEN 1 AND 100),
 description TEXT NOT NULL CHECK (char_length(description) <= 600),
 level TEXT NOT NULL CHECK (level IN ('Beginner','Intermediate','Advanced')),
 lesson TEXT REFERENCES lugha.content(id),
 created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_teacher_courses_owner ON lugha.teacher_courses(teacher,created_at);
ALTER TABLE lugha.teacher_courses ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON lugha.teacher_courses FROM PUBLIC, anon, authenticated;
COMMIT;
