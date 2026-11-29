CREATE TABLE annotations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id TEXT NOT NULL UNIQUE,
  document TEXT NOT NULL,
  section TEXT NOT NULL,
  name TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE INDEX annotations_document ON annotations (document, id DESC);

CREATE TABLE annotation_rate (
  visitor TEXT NOT NULL,
  window INTEGER NOT NULL,
  count INTEGER NOT NULL,
  PRIMARY KEY (visitor, window)
);

CREATE INDEX annotation_rate_expiry ON annotation_rate (window);
