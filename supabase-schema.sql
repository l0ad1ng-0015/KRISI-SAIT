-- Run this in Supabase → SQL Editor to create the tables

CREATE TABLE events (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  num         TEXT,
  type        TEXT,
  title       TEXT NOT NULL,
  paras       TEXT[],
  details     TEXT[],
  date        TEXT,
  event_date  DATE,
  form_url    TEXT,
  cover_image TEXT,
  topic              TEXT,       -- the "ТЕМА" question, e.g. "Какво разкриват..."
  topic_paras        TEXT[],     -- short paragraphs under the topic question
  description_paras  TEXT[],     -- the "ОПИСАНИЕ" paragraphs (often reused across webinars)
  registration_note  TEXT,       -- short "РЕГИСТРАЦИЯ" practical blurb
  gradient    TEXT DEFAULT 'linear-gradient(150deg,#d4bfc3 0%,#9e7a84 100%)',
  is_active   BOOLEAN DEFAULT true,
  sort_order  INTEGER DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE webinars (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_id    UUID REFERENCES events(id) ON DELETE CASCADE,
  title       TEXT,
  paras       TEXT[],
  date        TEXT,
  form_url    TEXT,
  sort_order  INTEGER DEFAULT 0
);

CREATE TABLE publications (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title         TEXT NOT NULL,
  author        TEXT DEFAULT 'Кристина Дойчинова',
  cover_color   TEXT DEFAULT '#c4a8b0',
  cover_image   TEXT,       -- uploaded cover photo (overrides cover_color when set)
  href          TEXT,       -- optional external link (e.g. Amazon/Ciela for a book)
  excerpt       TEXT,       -- short teaser shown on the card
  content_paras TEXT[],     -- article body paragraphs, rendered on /spodeliane/[id]
  is_active     BOOLEAN DEFAULT true,
  sort_order    INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (optional but recommended)
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE webinars ENABLE ROW LEVEL SECURITY;
ALTER TABLE publications ENABLE ROW LEVEL SECURITY;

-- Allow public read access (the public site reads these)
CREATE POLICY "Public read events" ON events FOR SELECT USING (is_active = true);
CREATE POLICY "Public read webinars" ON webinars FOR SELECT USING (true);
CREATE POLICY "Public read publications" ON publications FOR SELECT USING (is_active = true);

-- Service role key bypasses RLS, so the admin panel (which uses service key) can write freely

-- MIGRATION — run this if the "events" table already exists without event_date:
-- ALTER TABLE events ADD COLUMN IF NOT EXISTS event_date DATE;

-- MIGRATION — run this if the "events" table already exists without cover_image:
-- ALTER TABLE events ADD COLUMN IF NOT EXISTS cover_image TEXT;
-- (the admin panel's storage bucket for event photos is created automatically
-- on first upload — no extra Storage setup needed in the dashboard)

-- MIGRATION — run this if the "events" table already exists without the
-- Тема/Описание/Регистрация fields (webinar page redesign):
-- ALTER TABLE events ADD COLUMN IF NOT EXISTS topic TEXT;
-- ALTER TABLE events ADD COLUMN IF NOT EXISTS topic_paras TEXT[];
-- ALTER TABLE events ADD COLUMN IF NOT EXISTS description_paras TEXT[];
-- ALTER TABLE events ADD COLUMN IF NOT EXISTS registration_note TEXT;

-- MIGRATION — run this if the "publications" table already exists without
-- content_paras (Споделяне became an in-site blog instead of an external link):
-- ALTER TABLE publications ADD COLUMN IF NOT EXISTS content_paras TEXT[];

-- MIGRATION — run this if the "publications" table already exists without
-- cover_image (photo cover upload for publications):
-- ALTER TABLE publications ADD COLUMN IF NOT EXISTS cover_image TEXT;
