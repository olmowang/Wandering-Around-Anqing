CREATE TABLE IF NOT EXISTS visitors (
  digest TEXT PRIMARY KEY
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS totals (
  id INTEGER PRIMARY KEY CHECK(id=1),
  visitors INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO totals(id) VALUES(1);
CREATE TRIGGER IF NOT EXISTS count_visitor AFTER INSERT ON visitors
BEGIN
  UPDATE totals SET visitors=visitors+1 WHERE id=1;
END;

CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  target TEXT NOT NULL,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  body TEXT NOT NULL,
  created INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected'))
);
CREATE INDEX IF NOT EXISTS published ON comments(target,status,id);
CREATE INDEX IF NOT EXISTS queue ON comments(status,id);

-- Short-lived submission throttling, separate from the visitor counter.
CREATE TABLE IF NOT EXISTS submissions (
  receipt TEXT PRIMARY KEY,
  bucket TEXT NOT NULL,
  created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS by_bucket ON submissions(bucket,created);
CREATE INDEX IF NOT EXISTS by_time ON submissions(created);
CREATE TRIGGER IF NOT EXISTS throttle BEFORE INSERT ON submissions
WHEN (SELECT count(*) FROM submissions WHERE bucket=NEW.bucket) >= 12
  OR EXISTS (SELECT 1 FROM submissions WHERE bucket=NEW.bucket AND created>NEW.created-15)
BEGIN
  SELECT RAISE(IGNORE);
END;
