BEGIN;
-- Student search by name uses friend requests (the other student must accept) and opaque friend ids.
CREATE TABLE IF NOT EXISTS lugha.friend_ids (
 uid TEXT PRIMARY KEY REFERENCES lugha.users(id),
 fid TEXT UNIQUE NOT NULL
);
CREATE TABLE IF NOT EXISTS lugha.friend_requests (
 sender TEXT NOT NULL REFERENCES lugha.users(id),
 receiver TEXT NOT NULL REFERENCES lugha.users(id),
 at TEXT NOT NULL,
 PRIMARY KEY (sender, receiver),
 CHECK (sender <> receiver)
);
CREATE INDEX IF NOT EXISTS idx_friend_requests_receiver ON lugha.friend_requests(receiver);
ALTER TABLE lugha.friend_ids ENABLE ROW LEVEL SECURITY;
ALTER TABLE lugha.friend_requests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON lugha.friend_ids, lugha.friend_requests FROM PUBLIC, anon, authenticated;
COMMIT;
