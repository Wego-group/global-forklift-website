CREATE TABLE IF NOT EXISTS inquiries (
  id TEXT PRIMARY KEY, site TEXT NOT NULL, submitted_at TEXT NOT NULL,
  name TEXT NOT NULL, phone TEXT, email TEXT, company TEXT, country TEXT,
  product TEXT, quantity TEXT, message TEXT NOT NULL, source_path TEXT,
  language TEXT, inquiry_type TEXT, preferred_contact TEXT
);
CREATE INDEX IF NOT EXISTS inquiries_site_date ON inquiries(site, submitted_at);
