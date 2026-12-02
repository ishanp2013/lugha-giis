BEGIN;
-- Friend codes, friendships and daily nudges. Friends only ever see an alias, never an email.
CREATE TABLE IF NOT EXISTS lugha.friend_codes (
 uid TEXT PRIMARY KEY REFERENCES lugha.users(id),
 code TEXT UNIQUE NOT NULL CHECK (char_length(code) = 8)
);
CREATE TABLE IF NOT EXISTS lugha.friends (
 uid TEXT NOT NULL REFERENCES lugha.users(id),
 friend TEXT NOT NULL REFERENCES lugha.users(id),
 at TEXT NOT NULL,
 PRIMARY KEY (uid, friend),
 CHECK (uid <> friend)
);
CREATE TABLE IF NOT EXISTS lugha.nudges (
 sender TEXT NOT NULL REFERENCES lugha.users(id),
 receiver TEXT NOT NULL REFERENCES lugha.users(id),
 day TEXT NOT NULL,
 PRIMARY KEY (sender, receiver, day)
);
CREATE INDEX IF NOT EXISTS idx_friends_friend ON lugha.friends(friend);
ALTER TABLE lugha.friend_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE lugha.friends ENABLE ROW LEVEL SECURITY;
ALTER TABLE lugha.nudges ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON lugha.friend_codes, lugha.friends, lugha.nudges FROM PUBLIC, anon, authenticated;
COMMIT;
